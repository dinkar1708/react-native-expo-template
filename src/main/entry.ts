import { getAppVariant } from '@/core/config/env';

import { mainDev } from './mainDev';
import { mainMock } from './mainMock';
import { mainProd } from './mainProd';

/**
 * Picks the flavor the app was built with (APP_VARIANT) and runs its entry point.
 * Imported first by `index.ts`, so everything is registered before any screen renders.
 */
switch (getAppVariant()) {
  case 'prod':
    mainProd();
    break;
  case 'mock':
    mainMock();
    break;
  default:
    mainDev();
}
