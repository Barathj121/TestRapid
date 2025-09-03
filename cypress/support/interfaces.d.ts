declare namespace Cypress {
  /**
   * Interface for custom chainable commands
   */
  interface Chainable {
    /**
     * Check if the application is ready to be interacted with.
     *
     * @param selector Optional selector for JET component
     */
    whenReady(selector?: string): Chainable<null>;

    /**
     * Navigate to a particular page.
     *
     * @param pageId The pageId of the page to navigate towards.
     */
    navigate(pageId: string): Chainable<null>;

    /**
     * Navigate to a particular page via the app bar.
     *
     * @param pageId The pageId of the page to navigate towards.
     */
    navigateAppBar(pageId: string): Chainable<null>;
  }
}
