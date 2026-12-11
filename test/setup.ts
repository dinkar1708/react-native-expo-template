import { container } from '@/core/di/container';

import { resetRouterMock } from './helpers/expoRouterMock';
import { resetSecureStore } from './helpers/secureStoreMock';

jest.mock('expo-secure-store', () => require('./helpers/secureStoreMock'));
jest.mock('expo-router', () => require('./helpers/expoRouterMock'));

beforeEach(() => {
  resetSecureStore();
  resetRouterMock();
  container.reset();
});
