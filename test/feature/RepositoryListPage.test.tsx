import { fireEvent, screen, waitFor } from '@testing-library/react-native';

import { container } from '@/core/di/container';
import { userRepositoryToken } from '@/data/app_providers/appProviders';
import { MockUserRepository } from '@/data/remote/api/providers/user/mockUserRepository';
import type { UserRepository } from '@/data/remote/api/providers/user/userRepository';
import { RepositoryListPage } from '@/feature/repository_list/views/RepositoryListPage';
import { useUserSessionStore } from '@/feature/shared/providers/userSessionStore';

import { setSearchParams } from '../helpers/expoRouterMock';
import { renderScreen } from '../helpers/renderScreen';

describe('RepositoryListPage', () => {
  beforeEach(() => {
    setSearchParams({ title: 'Repositories' });
    useUserSessionStore.setState({ session: null, status: 'ready' });
  });

  it('shows the first page and loads the next page at the end of the list', async () => {
    container.register(userRepositoryToken, () => new MockUserRepository());
    await renderScreen(<RepositoryListPage />);

    await waitFor(() => expect(screen.getByTestId('repository_1')).toBeOnTheScreen());
    expect(screen.getByTestId('repositories_count')).toHaveTextContent(
      '10 repositories for @google',
    );

    await fireEvent(screen.getByTestId('repositories_list'), 'endReached');
    await waitFor(() =>
      expect(screen.getByTestId('repositories_count')).toHaveTextContent(/^20 repositories/),
    );
  });

  it('searches another user when the search is submitted', async () => {
    const getRepositories = jest.fn<
      ReturnType<UserRepository['getRepositories']>,
      [string, number, number]
    >(async () => []);
    container.register(userRepositoryToken, () => ({ getRepositories }));
    await renderScreen(<RepositoryListPage />);
    await waitFor(() => expect(screen.getByTestId('repositories_empty')).toBeOnTheScreen());

    await fireEvent.changeText(screen.getByTestId('repositories_search_input'), 'ada');
    await fireEvent(screen.getByTestId('repositories_search_input'), 'submitEditing');

    await waitFor(() => expect(getRepositories).toHaveBeenCalledWith('ada', 1, 10));
  });

  it('shows an error view and retries when the first load fails', async () => {
    const getRepositories = jest
      .fn<ReturnType<UserRepository['getRepositories']>, [string, number, number]>()
      .mockRejectedValueOnce(new Error('boom'))
      .mockResolvedValue([]);
    container.register(userRepositoryToken, () => ({ getRepositories }));
    await renderScreen(<RepositoryListPage />);

    const retry = await screen.findByText('Try Again');
    await fireEvent.press(retry);

    await waitFor(() => expect(screen.getByTestId('repositories_empty')).toBeOnTheScreen());
    expect(getRepositories).toHaveBeenCalledTimes(2);
  });
});
