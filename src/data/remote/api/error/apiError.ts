/** The different kinds of API errors the app distinguishes. */
export type ApiErrorType =
  | 'network' // connectivity issues
  | 'timeout' // request timeout
  | 'server' // 5xx
  | 'client' // other 4xx
  | 'unauthorized' // 401
  | 'forbidden' // 403
  | 'notFound' // 404
  | 'cancelled' // request cancelled
  | 'unknown';

export interface ApiErrorInit {
  type: ApiErrorType;
  message: string;
  statusCode?: number;
  cause?: unknown;
}

/** An error returned by the API layer, with a user-friendly message. */
export class ApiError extends Error {
  readonly type: ApiErrorType;
  readonly statusCode?: number;
  readonly cause?: unknown;

  constructor({ type, message, statusCode, cause }: ApiErrorInit) {
    super(message);
    this.name = 'ApiError';
    this.type = type;
    this.statusCode = statusCode;
    this.cause = cause;
    // Keep `instanceof ApiError` working when compiled to older targets.
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  /** A message that is safe to show to the user. */
  get userMessage(): string {
    switch (this.type) {
      case 'network':
        return 'No internet connection. Please check your network.';
      case 'timeout':
        return 'Request timed out. Please try again.';
      case 'server':
        return 'Server error. Please try again later.';
      case 'unauthorized':
        return 'Session expired. Please login again.';
      case 'forbidden':
        return "Access denied. You don't have permission.";
      case 'notFound':
        return 'Resource not found.';
      case 'cancelled':
        return 'Request cancelled.';
      case 'client':
      case 'unknown':
        return this.message.length > 0 ? this.message : 'Something went wrong.';
    }
  }

  toString(): string {
    return `ApiError(type: ${this.type}, message: ${this.message}, statusCode: ${this.statusCode})`;
  }
}
