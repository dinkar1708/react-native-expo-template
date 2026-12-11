import axios, {
  AxiosError,
  type AxiosAdapter,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';

import { SecureStorageService } from '@/data/local/secureStorageService';
import { ApiPath } from '@/data/remote/api/client/apiConstants';
import { installAuthInterceptor } from '@/data/remote/api/client/authInterceptor';

function reply(config: InternalAxiosRequestConfig, status: number, data: unknown) {
  const response = { status, statusText: '', headers: {}, config, data };
  return status >= 200 && status < 300
    ? Promise.resolve(response)
    : Promise.reject(new AxiosError('failed', 'ERR_BAD_REQUEST', config, null, response));
}

describe('installAuthInterceptor', () => {
  const originalAdapter = axios.defaults.adapter;
  let storage: SecureStorageService;
  let http: AxiosInstance;
  let refreshCalls: number;
  let refreshStatus: number;
  let onSessionExpired: jest.Mock;

  beforeEach(() => {
    refreshCalls = 0;
    refreshStatus = 200;
    onSessionExpired = jest.fn();
    storage = new SecureStorageService();

    // A fake server: the refresh endpoint hands out "new-token", other calls need it.
    const adapter: AxiosAdapter = async (config) => {
      if (config.url === ApiPath.refreshToken) {
        refreshCalls += 1;
        return reply(config, refreshStatus, {
          access_token: 'new-token',
          refresh_token: 'new-refresh',
        });
      }
      const authorization = config.headers.get('Authorization');
      return authorization === 'Bearer new-token'
        ? reply(config, 200, { ok: true })
        : reply(config, 401, {});
    };
    // Instances created by `axios.create` (including the refresh client) inherit the default.
    axios.defaults.adapter = adapter;
    http = axios.create({ baseURL: 'https://api.example.com' });
    installAuthInterceptor(http, { storage, onSessionExpired });
  });

  afterEach(() => {
    axios.defaults.adapter = originalAdapter;
  });

  it('adds the stored token to the request', async () => {
    await storage.saveAuthToken('new-token');
    const response = await http.get('users');
    expect(response.data).toEqual({ ok: true });
    expect(refreshCalls).toBe(0);
  });

  it('sends no token and does not refresh for a public endpoint (skipAuth)', async () => {
    await storage.saveAuthToken('mock-access-token');
    await storage.saveRefreshToken('refresh');
    await expect(http.get('public', { skipAuth: true })).rejects.toMatchObject({
      response: { status: 401 },
    });
    expect(refreshCalls).toBe(0);
    expect(onSessionExpired).not.toHaveBeenCalled();
  });

  it('does not add the token to a public request', async () => {
    let sent: unknown = 'not called';
    http.defaults.adapter = async (config) => {
      sent = config.headers.get('Authorization');
      return reply(config, 200, { ok: true });
    };
    await storage.saveAuthToken('mock-access-token');
    await http.get('public', { skipAuth: true });
    expect(sent).toBeUndefined();
  });

  it('refreshes the token on 401 and retries the request', async () => {
    await storage.saveAuthToken('old-token');
    await storage.saveRefreshToken('refresh');

    const response = await http.get('users');

    expect(response.data).toEqual({ ok: true });
    expect(refreshCalls).toBe(1);
    expect(await storage.getAuthToken()).toBe('new-token');
    expect(await storage.getRefreshToken()).toBe('new-refresh');
    expect(onSessionExpired).not.toHaveBeenCalled();
  });

  it('shares one refresh call between parallel requests', async () => {
    await storage.saveAuthToken('old-token');
    await storage.saveRefreshToken('refresh');

    const results = await Promise.all([http.get('a'), http.get('b'), http.get('c')]);

    expect(results.every((result) => result.data.ok)).toBe(true);
    expect(refreshCalls).toBe(1);
  });

  it('expires the session when there is no refresh token', async () => {
    await storage.saveAuthToken('old-token');

    await expect(http.get('users')).rejects.toBeInstanceOf(AxiosError);

    expect(refreshCalls).toBe(0);
    expect(onSessionExpired).toHaveBeenCalledTimes(1);
    expect(await storage.getAuthToken()).toBeNull();
  });

  it('expires the session when the refresh fails', async () => {
    refreshStatus = 401;
    await storage.saveAuthToken('old-token');
    await storage.saveRefreshToken('refresh');

    await expect(http.get('users')).rejects.toBeInstanceOf(AxiosError);

    expect(onSessionExpired).toHaveBeenCalledTimes(1);
    expect(await storage.getRefreshToken()).toBeNull();
  });
});
