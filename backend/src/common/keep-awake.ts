import { Logger } from '@nestjs/common';

/** Render puts a free service to sleep after 15 minutes without a request. This leaves room for a missed one. */
const EVERY_MS = 5 * 60_000;

/**
 * Requests this API's own public address on a timer, so its host never sees it idle. It must be the public
 * address: a request to localhost does not count. Returns a function that stops it.
 */
export function keepAwake(publicUrl: string, everyMs = EVERY_MS): () => void {
  const logger = new Logger('KeepAwake');
  const url = `${publicUrl.replace(/\/$/, '')}/api/v1/health/awake`;
  const ping = async () => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      await response.body?.cancel();
      if (!response.ok) logger.warn(`${url} answered ${response.status}`);
    } catch (error) {
      logger.warn(`${url} could not be reached: ${(error as Error).message}`);
    }
  };
  const timer = setInterval(() => void ping(), everyMs);
  timer.unref();
  return () => clearInterval(timer);
}
