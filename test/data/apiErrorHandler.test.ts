import { AxiosError, type InternalAxiosRequestConfig } from 'axios';

import { ApiError } from '@/data/remote/api/error/apiError';
import { ApiErrorHandler } from '@/data/remote/api/error/apiErrorHandler';

function responseError(status: number, data: unknown): AxiosError {
  const config = { headers: {} } as InternalAxiosRequestConfig;
  return new AxiosError('failed', 'ERR_BAD_RESPONSE', config, null, {
    status,
    statusText: '',
    headers: {},
    config,
    data,
  });
}

describe('ApiErrorHandler', () => {
  it('keeps an ApiError as it is', () => {
    const error = new ApiError({ type: 'server', message: 'x' });
    expect(ApiErrorHandler.handleError(error)).toBe(error);
  });

  it.each([
    [500, 'server'],
    [503, 'server'],
    [401, 'unauthorized'],
    [403, 'forbidden'],
    [404, 'notFound'],
    [422, 'client'],
  ])('maps status %i to %s', (status, type) => {
    const result = ApiErrorHandler.handleError(responseError(status, {}));
    expect(result.type).toBe(type);
    expect(result.statusCode).toBe(status);
  });

  it('reads the message from the response body', () => {
    expect(ApiErrorHandler.handleError(responseError(400, { message: 'Bad input' })).message).toBe(
      'Bad input',
    );
    expect(ApiErrorHandler.handleError(responseError(400, { error: 'Nope' })).message).toBe('Nope');
    expect(ApiErrorHandler.handleError(responseError(400, 'plain text')).message).toBe(
      'plain text',
    );
  });

  it('maps timeouts', () => {
    const error = new AxiosError('timeout', 'ECONNABORTED');
    expect(ApiErrorHandler.handleError(error).type).toBe('timeout');
  });

  it('maps network errors', () => {
    const error = new AxiosError('Network Error', 'ERR_NETWORK');
    const result = ApiErrorHandler.handleError(error);
    expect(result.type).toBe('network');
    expect(result.userMessage).toContain('No internet');
  });

  it('maps unknown values', () => {
    expect(ApiErrorHandler.handleError(new Error('boom')).message).toBe('boom');
    expect(ApiErrorHandler.handleError('text').type).toBe('unknown');
  });
});
