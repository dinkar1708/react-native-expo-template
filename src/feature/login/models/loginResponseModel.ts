export interface LoginResponseModel {
  id: number;
  userName: string;
  /** Access token. Saved to secure storage by the user session store. */
  token?: string;
  /** Refresh token, used by the auth interceptor when the access token expires. */
  refreshToken?: string;
}
