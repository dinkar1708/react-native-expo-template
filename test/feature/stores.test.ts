import { registerAppProviders } from '@/data/app_providers/appProviders';
import { ApiConfig } from '@/data/remote/api/client/apiConfig';
import { useCounterStore } from '@/feature/counter/providers/counterStore';
import { useThemeModeStore } from '@/feature/shared/providers/themeModeStore';
import { isAuthenticated, useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { useUsersFilterStore } from '@/feature/users/providers/usersFilterStore';
import { filterUsers } from '@/feature/users/providers/useUsers';

describe('counter store', () => {
  beforeEach(() => useCounterStore.getState().reset());

  it('increments and resets', () => {
    useCounterStore.getState().increment();
    useCounterStore.getState().increment();
    expect(useCounterStore.getState().value).toBe(2);
    useCounterStore.getState().reset();
    expect(useCounterStore.getState().value).toBe(0);
  });

  it('never goes below zero', () => {
    useCounterStore.getState().decrement();
    expect(useCounterStore.getState().value).toBe(0);
  });
});

describe('theme mode store', () => {
  it('starts light and toggles', () => {
    useThemeModeStore.getState().setThemeMode('light');
    useThemeModeStore.getState().toggle();
    expect(useThemeModeStore.getState().mode).toBe('dark');
  });
});

describe('users filter', () => {
  it('stores and clears the query', () => {
    useUsersFilterStore.getState().setQuery('ada');
    expect(useUsersFilterStore.getState().filter.query).toBe('ada');
    useUsersFilterStore.getState().clear();
    expect(useUsersFilterStore.getState().filter.query).toBe('');
  });

  it('filterUsers ignores case and spaces around the query', () => {
    const users = [
      { id: 1, name: 'Ada Lovelace' },
      { id: 2, name: 'Grace Hopper' },
    ];
    expect(filterUsers(users, '  ADA ')).toEqual([users[0]]);
    expect(filterUsers(users, '')).toEqual(users);
    expect(filterUsers(users, 'zzz')).toEqual([]);
  });
});

describe('user session store', () => {
  beforeEach(() => {
    registerAppProviders(new ApiConfig('https://api.example.com', 'key'));
    useUserSessionStore.setState({ session: null, status: 'idle' });
  });

  it('saves a real login to secure storage and restores it', async () => {
    await useUserSessionStore.getState().login({
      username: 'ada',
      email: 'ada@example.com',
      loginMethod: 'email',
      token: 'token',
      refreshToken: 'refresh',
    });
    expect(isAuthenticated(useUserSessionStore.getState().session)).toBe(true);

    // A new app start: the memory is empty but secure storage still has the session.
    useUserSessionStore.setState({ session: null, status: 'idle' });
    await useUserSessionStore.getState().restore();

    const { session, status } = useUserSessionStore.getState();
    expect(status).toBe('ready');
    expect(session).toMatchObject({ username: 'ada', email: 'ada@example.com', token: 'token' });
  });

  it('does not save a guest session', async () => {
    await useUserSessionStore.getState().login({ username: 'guest', loginMethod: 'guest' });
    expect(useUserSessionStore.getState().session?.isGuest).toBe(true);

    useUserSessionStore.setState({ session: null, status: 'idle' });
    await useUserSessionStore.getState().restore();
    expect(useUserSessionStore.getState().session).toBeNull();
    expect(useUserSessionStore.getState().status).toBe('ready');
  });

  it('logout clears memory and storage', async () => {
    await useUserSessionStore.getState().login({
      username: 'ada',
      loginMethod: 'email',
      token: 'token',
    });
    await useUserSessionStore.getState().logout();

    expect(useUserSessionStore.getState().session).toBeNull();
    useUserSessionStore.setState({ status: 'idle' });
    await useUserSessionStore.getState().restore();
    expect(useUserSessionStore.getState().session).toBeNull();
  });

  it('updateProfile changes the email and keeps the rest', async () => {
    await useUserSessionStore.getState().login({
      username: 'ada',
      email: 'old@example.com',
      loginMethod: 'email',
      token: 'token',
    });
    await useUserSessionStore.getState().updateProfile({ email: 'new@example.com' });
    expect(useUserSessionStore.getState().session).toMatchObject({
      username: 'ada',
      email: 'new@example.com',
    });
  });

  it('is not authenticated without a token', () => {
    expect(isAuthenticated(null)).toBe(false);
    expect(isAuthenticated({ isGuest: false, loginMethod: 'email' })).toBe(false);
  });
});
