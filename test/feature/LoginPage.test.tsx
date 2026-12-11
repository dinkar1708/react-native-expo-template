import { fireEvent, screen, waitFor } from '@testing-library/react-native';

import { registerAppProviders } from '@/data/app_providers/appProviders';
import { ApiConfig } from '@/data/remote/api/client/apiConfig';
import { loginDelay } from '@/feature/login/providers/useLogin';
import { LoginPage } from '@/feature/login/views/LoginPage';
import { AppRoutes } from '@/feature/shared/navigation/appRoutes';
import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { useSnackBarStore } from '@/feature/shared/utils/uiUtils';

import { router } from '../helpers/expoRouterMock';
import { renderScreen } from '../helpers/renderScreen';

describe('LoginPage', () => {
  beforeEach(() => {
    loginDelay.ms = 0;
    registerAppProviders(new ApiConfig('https://api.example.com', 'key'));
    useUserSessionStore.setState({ session: null, status: 'idle' });
    useSnackBarStore.setState({ current: null });
  });

  it('logs in and opens the home tabs', async () => {
    await renderScreen(<LoginPage />);

    await fireEvent.changeText(screen.getByTestId('login_username'), 'ada');
    await fireEvent.press(screen.getByTestId('login_submit'));

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith(AppRoutes.homeWithTabs));
    expect(useUserSessionStore.getState().session).toMatchObject({
      username: 'ada',
      isGuest: false,
      loginMethod: 'email',
    });
    expect(useSnackBarStore.getState().current?.message).toBe('Welcome ada!');
  });

  it('asks for a username when it is empty', async () => {
    await renderScreen(<LoginPage />);

    await fireEvent.changeText(screen.getByTestId('login_username'), '');
    await fireEvent.press(screen.getByTestId('login_submit'));

    expect(useSnackBarStore.getState().current?.message).toBe('Please enter a username');
    expect(router.replace).not.toHaveBeenCalled();
  });

  it('continues as guest without saving a token', async () => {
    await renderScreen(<LoginPage />);

    await fireEvent.press(screen.getByTestId('login_guest'));

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith(AppRoutes.homeWithTabs));
    expect(useUserSessionStore.getState().session?.isGuest).toBe(true);
  });
});
