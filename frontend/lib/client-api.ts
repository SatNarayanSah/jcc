/** Browser calls to the same-origin API. */
export class RequestError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fieldErrors: Record<string, string> = {},
  ) {
    super(message);
  }
}

const TIMEOUT_MS = 20_000;
const OFFLINE = 'The college server could not be reached. Check your connection and try again.';
let csrfToken: string | null = null;

/** Turns any failed reply, including one from a proxy that is not JSON, into a readable error. */
export function toError(status: number, text: string): RequestError {
  try {
    const body = JSON.parse(text) as { code?: string; message?: string; fieldErrors?: Record<string, string> };
    if (body.code && body.message) return new RequestError(status, body.code, body.message, body.fieldErrors);
  } catch {
    // Not from the API.
  }
  return new RequestError(status, 'unavailable', OFFLINE);
}

async function request(method: string, path: string, body?: unknown, headers: Record<string, string> = {}) {
  let response: Response;
  let text: string;
  try {
    response = await fetch(`/api/v1${path}`, {
      method, cache: 'no-store', credentials: 'same-origin', signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { ...(body !== undefined && { 'Content-Type': 'application/json' }), ...headers },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    text = await response.text();
  } catch (error) {
    throw new RequestError(0, 'unavailable', (error as Error).name === 'TimeoutError'
      ? 'The connection is slow and the server did not answer. Try again.' : OFFLINE);
  }
  if (!response.ok) throw toError(response.status, text);
  return text ? JSON.parse(text) : null;
}

export const publicPost = <T>(path: string, body: unknown): Promise<T> => request('POST', path, body);
export const staffGet = <T>(path: string): Promise<T> => request('GET', path);

export async function getCsrfToken(refresh = false): Promise<string> {
  if (!csrfToken || refresh) csrfToken = (await request('GET', '/auth/me')).csrfToken as string;
  return csrfToken;
}

/** Staff writes. A token from an earlier sign-in is replaced once, quietly. */
export async function staffSend<T>(method: 'POST' | 'PATCH' | 'PUT' | 'DELETE', path: string, body?: unknown): Promise<T> {
  try {
    return await request(method, path, body, { 'X-CSRF-Token': await getCsrfToken() });
  } catch (error) {
    if (!(error instanceof RequestError) || error.code !== 'csrf_failed') throw error;
    return request(method, path, body, { 'X-CSRF-Token': await getCsrfToken(true) });
  }
}
