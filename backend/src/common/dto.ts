import { type PipeTransform, Injectable } from '@nestjs/common';
import { Transform, Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min, ValidateIf } from 'class-validator';
import type { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import { notFound } from './errors.js';

export const Trim = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() : value));

/** For optional text: blank input means "not provided". */
export const TrimToNull = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.replace(/\r\n?/g, '\n').trim() || null : value));

/** May be left out, but may not be null (unlike IsOptional). */
export const Omittable = () => ValidateIf((_object, value) => value !== undefined);

export class PageQuery {
  @IsOptional() @Type(() => Number)
  @IsInt({ message: 'Page must be a whole number.' })
  @Min(1, { message: 'Page starts at 1.' })
  @Max(100_000, { message: 'Page is too high.' })
  page = 1;

  @IsOptional() @Type(() => Number)
  @IsInt({ message: 'Page size must be a whole number.' })
  @Min(1, { message: 'Page size must be at least 1.' })
  @Max(50, { message: 'Page size can be at most 50.' })
  pageSize = 12;
}

export class SearchQuery extends PageQuery {
  @IsOptional() @TrimToNull()
  @IsString({ message: 'Search must be text.' })
  @MaxLength(100, { message: 'Search can be at most 100 characters.' })
  q?: string | null;
}

export interface Page<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

export async function paginate<E extends ObjectLiteral, T>(
  query: SelectQueryBuilder<E>,
  { page, pageSize }: PageQuery,
  map: (entity: E) => T,
): Promise<Page<T>> {
  const [rows, total] = await query.skip((page - 1) * pageSize).take(pageSize).getManyAndCount();
  return { items: rows.map(map), page, pageSize, total };
}

/** Escapes LIKE wildcards so a search for "100%" means exactly that. */
export const contains = (text: string) => `%${text.replace(/[\\%_]/g, '\\$&')}%`;

@Injectable()
export class IdPipe implements PipeTransform<string, string> {
  transform(value: string) {
    if (!/^[1-9]\d{0,17}$/.test(value)) throw notFound('This item');
    return value;
  }
}
