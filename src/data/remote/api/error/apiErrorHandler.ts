import axios, { type AxiosError } from 'axios';

import { ApiError, type ApiErrorType } from './apiError';

/** Turns any thrown value into an [ApiError]. */
export const ApiErrorHandler = {
  handleError(error: unknown): ApiError {
    if (error instanceof ApiError) {
      return error;
    }
    if (axios.isCancel(error)) {
      return new ApiError({ type: 'cancelled', message: 'Request cancelled', cause: error });
    }
    if (axios.isAxiosError(error)) {
      return handleAxiosError(error);
    }
    return new ApiError({
      type: 'unknown',
      message: error instanceof Error ? error.message : String(error),
      cause: error,
    });
  },

  /** Maps an HTTP status code to an error type. */
  errorTypeFromStatusCode(statusCode: number): ApiErrorType {
    if (statusCode >= 500) return 'server';
    if (statusCode === 401) return 'unauthorized';
    if (statusCode === 403) return 'forbidden';
    if (statusCode === 404) return 'notFound';
    if (statusCode >= 400 && statusCode < 500) return 'client';
    return 'unknown';
  },
};

function handleAxiosError(error: AxiosError): ApiError {
  if (error.response) {
    return handleBadResponse(error);
  }
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return new ApiError({ type: 'timeout', message: 'Request timeout', cause: error });
  }
  if (error.code === 'ERR_NETWORK') {
    return new ApiError({ type: 'network', message: 'No internet connection', cause: error });
  }
  return new ApiError({
    type: 'unknown',
    message: error.message || 'Unknown error occurred',
    cause: error,
  });
}

function handleBadResponse(error: AxiosError): ApiError {
  const statusCode = error.response?.status;
  const data = error.response?.data as unknown;

  // Try to extract the error message from the response body.
  let message = 'Request failed';
  if (typeof data === 'string' && data.length > 0) {
    message = data;
  } else if (data && typeof data === 'object') {
    const body = data as Record<string, unknown>;
    if (typeof body.message === 'string') message = body.message;
    else if (typeof body.error === 'string') message = body.error;
  }

  if (statusCode === undefined) {
    return new ApiError({ type: 'unknown', message, cause: error });
  }
  return new ApiError({
    type: ApiErrorHandler.errorTypeFromStatusCode(statusCode),
    message,
    statusCode,
    cause: error,
  });
}
