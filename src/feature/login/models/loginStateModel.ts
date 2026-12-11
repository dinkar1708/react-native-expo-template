import type { ApiResultState } from '@/data/remote/api/apiResultState';

import type { LoginResponseModel } from './loginResponseModel';

/**
 * An explicit login state, for code that does not use the mutation state of TanStack Query
 * (`isPending`, `isError`, `data`) directly.
 */
export interface LoginStateModel {
  apiResultState: ApiResultState;
  errorMessage: string;
  loginResponseModel?: LoginResponseModel;
}

export const initialLoginState: LoginStateModel = {
  apiResultState: 'initial',
  errorMessage: '',
};
