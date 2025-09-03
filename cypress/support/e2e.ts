// ***********************************************************
// This example support/index.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';
import 'cypress-mochawesome-reporter/register';

const resizeObserverLoopErrRe = /^[^(ResizeObserver loop limit exceeded)]/;

// Alternatively you can use CommonJS syntax:
// require('./commands')

Cypress.on('window:before:load', (win) => {
  win['TESTING'] = true;
  window.localStorage.setItem('gbu-show-message', 'true');
});

Cypress.on('uncaught:exception', (err) => {
  // WORKAROUND FOR EXCEPTION WITH SPECTRA-NAV-LIST
  if (err.message.trim().includes(`Cannot read properties of null (reading 'GetKey')`)) {
    return false;
  }

  if (resizeObserverLoopErrRe.test(err.message)) {
    return false;
  }
});
