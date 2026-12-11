import type { AxiosInstance } from 'axios';

import { logger } from '@/core/utils/logger';

import { ApiErrorHandler } from '../error/apiErrorHandler';

/** Turns every failed request into an [ApiError], so callers deal with one error type. */
export function installErrorInterceptor(http: AxiosInstance): void {
  http.interceptors.response.use(undefined, (error: unknown) => {
    const apiError = ApiErrorHandler.handleError(error);

    logger.debug(`API error: ${apiError.type}`, {
      statusCode: apiError.statusCode,
      message: apiError.message,
      userMessage: apiError.userMessage,
    });
    return Promise.reject(apiError);
  });
}
