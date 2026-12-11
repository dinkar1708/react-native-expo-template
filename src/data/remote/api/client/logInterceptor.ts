import type { AxiosInstance } from 'axios';

import { logger } from '@/core/utils/logger';

const SENSITIVE_HEADERS = ['authorization', 'api-key', 'cookie', 'set-cookie'];

function redact(headers: Record<string, unknown> | undefined): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(headers ?? {})) {
    result[name] = SENSITIVE_HEADERS.includes(name.toLowerCase()) ? '***' : value;
  }
  return result;
}

/** Logs requests and responses in development builds only. Sensitive headers are redacted. */
export function installLogInterceptor(http: AxiosInstance): void {
  if (!__DEV__) {
    return;
  }

  http.interceptors.request.use((config) => {
    logger.debug(
      `API -> ${config.method?.toUpperCase()} ${config.baseURL ?? ''}${config.url ?? ''}`,
      {
        params: config.params,
        headers: redact(config.headers as unknown as Record<string, unknown>),
      },
    );
    return config;
  });

  http.interceptors.response.use((response) => {
    logger.debug(`API <- ${response.status} ${response.config.url ?? ''}`);
    return response;
  });
}
