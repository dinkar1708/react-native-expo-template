import { fireEvent, screen, waitFor } from '@testing-library/react-native';

import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';
import { useUsersFilterStore } from '@/feature/users/providers/usersFilterStore';
import { UsersPage } from '@/feature/users/views/UsersPage';

import { renderScreen } from '../helpers/renderScreen';

describe('UsersPage', () => {
  beforeEach(() => {
    useUserSessionStore.setState({ session: null, status: 'ready' });
    useUsersFilterStore.getState().clear();
  });

  it('lists the users', async () => {
    await renderScreen(<UsersPage />);
    await waitFor(() => expect(screen.getByTestId('user_2')).toBeOnTheScreen());
    expect(screen.getByText('Demo User')).toBeOnTheScreen();
  });

  it('filters the list after the user stops typing', async () => {
    await renderScreen(<UsersPage />);
    await waitFor(() => expect(screen.getByTestId('user_2')).toBeOnTheScreen());

    await fireEvent.changeText(screen.getByTestId('users_search_input'), 'demo');

    // The filter is applied after a short debounce.
    await waitFor(() => expect(screen.queryByTestId('user_1')).not.toBeOnTheScreen());
    expect(screen.getByTestId('user_2')).toBeOnTheScreen();
  });

  it('shows an empty message when nothing matches', async () => {
    await renderScreen(<UsersPage />);
    await waitFor(() => expect(screen.getByTestId('user_2')).toBeOnTheScreen());

    await fireEvent.changeText(screen.getByTestId('users_search_input'), 'zzzz');

    expect(await screen.findByText('No users found.')).toBeOnTheScreen();
  });
});
