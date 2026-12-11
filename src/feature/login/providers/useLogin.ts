import { useMutation } from '@tanstack/react-query';

import { logger } from '@/core/utils/logger';

import type { LoginRequestModel } from '../models/loginRequestModel';
import type { LoginResponseModel } from '../models/loginResponseModel';

/** How long the simulated login call takes. Tests set it to 0. */
export const loginDelay = { ms: 2000 };

/**
 * Login request. TanStack Query's mutation tracks loading, success and error for us
 * (`isPending`, `isSuccess`, `isError`), so there is no hand-made state class.
 */
export function useLogin() {
  return useMutation<LoginResponseModel, Error, LoginRequestModel>({
    mutationFn: async (request) => {
      logger.debug(`Login requested for ${request.userName}`);

      // Simulate an API call.
      await new Promise((resolve) => setTimeout(resolve, loginDelay.ms));

      // TODO: replace with an actual API call, for example:
      // return container.resolve(userRepositoryToken).login(request);
      // To test error handling: throw new Error('Invalid credentials from API');
      return {
        id: 1,
        userName: request.userName.length > 0 ? request.userName : 'user@example.com',
        token: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      };
    },
  });
}
