import { bootstrap } from '@gbu/rapid-providers';
import 'raw-loader!./index.html';
import './styles/app.css';
import './styles/theme.css';

bootstrap({
  /**
   * Load the app.
   *
   * @returns The app.
   */
  loadApp: () => import('./components/app'),
  translationsProps: {
    /**
     * For applications deployed to a subdirectory, optionally pass a base
     * path for locating translations.
     *
     * @returns string The path to prepend to translations location.
     */
    getBasePath: () => window['GBU_RAPID']?.TRANSLATIONS_BASE_PATH ?? '',
  },
  csp: {
    enabled: true,
  },
});
