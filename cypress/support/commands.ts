import '@testing-library/cypress/add-commands';
import '@4tw/cypress-drag-drop';

const BUSY_CONTEXT_WAITFOR_TIMEOUT = 1000;

Cypress.Commands.add('whenReady', (selector: string) => {
  cy.window()
    .its('oj.Context', { timeout: 40000 })
    .should('exist')
    .should((context) => context.getPageContext().getBusyContext().whenReady(BUSY_CONTEXT_WAITFOR_TIMEOUT));
  if (selector) {
    if (!selector.startsWith('oj-')) {
      throw new Error(`Invalid JET element "${selector}" passed to whenReady!`);
    }
    cy.get(`${selector}.oj-complete`, { timeout: 15000 });
    cy.window()
      .its('oj.Context')
      .should('exist')
      .should((context) => {
        return context
          .getContext(document.querySelector(`${selector}.oj-complete`))
          .getBusyContext()
          .whenReady(BUSY_CONTEXT_WAITFOR_TIMEOUT);
      });
  }
});

Cypress.Commands.add('navigate', (pageName: string) => {
  // refactored the cy.get calls
  cy.whenReady();
  cy.whenReady('oj-sp-ask-oracle');
  cy.findByTitle('Ask Oracle').click();
  cy.whenReady('oj-sp-ask-oracle-product-map');
  cy.get('body').then(($body) => {
    if ($body.find('oj-sp-ask-oracle-product-map').length) {
      cy.findByRole('link', { name: 'Suggestions' }).then(($element) => {
        if ($element.length) {
          cy.findByRole('link', { name: 'Suggestions' }).click();
          cy.whenReady();
          //  cy.get('.oj-sp-navigationlist-search-results').scrollTo('bottom', { duration: 500 });
          //  cy.whenReady();
          //  cy.get('.oj-sp-navigationlist-search-results').scrollTo('top', { duration: 500 });
        }
      });
    }
  });
  cy.findAllByTitle(`${pageName}`).first().scrollIntoView();
  cy.findAllByTitle(`${pageName}`).first().should('be.visible');
  cy.findAllByTitle(`${pageName}`).first().click({ scrollBehavior: false });
  cy.whenReady();
});

Cypress.Commands.add('navigateAppBar', (pageName: string) => {
  cy.whenReady();
  cy.findByTitle('Navigation Menu').click();
  cy.whenReady();
  cy.findByRole('treeitem', { name: pageName }).click();
  cy.whenReady();
});
