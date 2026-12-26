import {
  type ArgumentsHost, Catch, type ExceptionFilter, HttpException, Logger, type ValidationError,
} from '@nestjs/common';
import type { Response } from 'express';
import { QueryFailedError } from 'typeorm';

export type FieldErrors = Record<string, string>;

/** Every deliberate API failure. Messages are safe to show to people. */
export class ApiError extends HttpException {
  constructor(
    status: number,
    readonly code: string,
    message: string,
    readonly fieldErrors?: FieldErrors,
    readonly retryAfterSeconds?: number,
  ) {
    super(message, status);
  }
}

export const notFound = (what: string) => new ApiError(404, 'not_found', `${what} was not found.`);
export const invalid = (fieldErrors: FieldErrors) =>
  new ApiError(400, 'validation_failed', 'Please check the highlighted fields.', fieldErrors);

export function fromValidation(errors: ValidationError[]): ApiError {
  const fields: FieldErrors = {};
  for (const { property, constraints = {} } of errors) {
    fields[property] = constraints.whitelistValidation
      ? 'This field is not supported.'
      : (Object.values(constraints)[0] ?? 'This value is not valid.');
  }
  return invalid(fields);
}

const dbErrorCode = (error: unknown) =>
  error instanceof QueryFailedError ? (error.driverError as { code?: string }).code : undefined;

export const isDuplicate = (error: unknown) => dbErrorCode(error) === '23505';
/** Deleting a row something still points at. PostgreSQL 18 reports 23001, earlier versions 23503. */
export const isStillReferenced = (error: unknown) => ['23001', '23503'].includes(dbErrorCode(error) ?? '');
/** The code is newer than the database. */
export const isMissingTable = (error: unknown) => dbErrorCode(error) === '42P01';
/** PostgreSQL text cannot hold a NUL character, which only a hand-made request would contain. */
const isUnstorableText = (error: unknown) => dbErrorCode(error) === '22021';

const GENERIC: Record<number, [string, string]> = {
  400: ['bad_request', 'The request could not be understood.'],
  401: ['unauthenticated', 'Please sign in.'],
  403: ['forbidden', 'This action is not allowed.'],
  404: ['not_found', 'Not found.'],
  413: ['file_too_large', 'The file is too large. The limit is 5 MB.'],
};

@Catch()
export class ErrorFilter implements ExceptionFilter {
  private readonly logger = new Logger('Error');

  catch(error: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    if (response.headersSent) return void response.end();

    if (error instanceof ApiError) {
      if (error.retryAfterSeconds) response.setHeader('Retry-After', error.retryAfterSeconds);
      return void response.status(error.getStatus()).json({
        code: error.code,
        message: error.message,
        ...(error.fieldErrors && { fieldErrors: error.fieldErrors }),
      });
    }

    // Framework and body-parser errors carry a 4xx status; their text is replaced with a safe message.
    const raw = isUnstorableText(error) ? 400
      : error instanceof HttpException ? error.getStatus() : Number((error as { status?: number })?.status);
    const status = raw >= 400 && raw < 500 ? raw : 500;
    if (status === 500) {
      // Query errors can quote submitted values, so only their code is logged.
      this.logger.error(
        error instanceof QueryFailedError
          ? `Database error ${dbErrorCode(error)}`
          : ((error as Error)?.stack ?? 'Unknown error'),
      );
    }
    const [code, message] = GENERIC[status]
      ?? (status === 500 ? ['server_error', 'Something went wrong. Please try again.'] : GENERIC[400]);
    response.status(status).json({ code, message });
  }
}
