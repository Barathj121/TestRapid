/* eslint-disable @typescript-eslint/no-explicit-any */

export {};

// Spectra does not yet have proper types, so cast to any for the moment
declare global {
  namespace preact.JSX {
    /**
     * Intrinsic elements for the rapid-app
     */
    interface IntrinsicElements {
      'oj-sp-list-item-template': any;
      'oj-sp-header-general-overview': any;
      'oj-gbu-app-vcomp-page': any;
      'oj-gbu-app-shell': any;
      'oj-sp-guided-process': any;
      'oj-gbu-app-page': any;
      'oj-gbu-comp-app-bar': any;
      'oj-gbu-comp-footer': any;
      'oj-gbu-comp-page-header': any;
      'oj-gbu-test-preact-life-cycles': any;
      'oj-gbu-app-render-section': any;
      'oj-sp-header-general-overview': any;
      'oj-gbu-app-vcomp-page': any;
      'oj-gbu-app-shell': any;
      'oj-sp-guided-process': any;
      'oj-dynamic-form': any;
      'oj-sp-simple-create-edit': any;
    }
  }
}
