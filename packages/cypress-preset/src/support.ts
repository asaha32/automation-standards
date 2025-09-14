/**
 * Cypress support file with common utilities
 */

import './commands';

// Global error handling
Cypress.on('uncaught:exception', (err, runnable) => {
  // Don't fail tests on uncaught exceptions
  return false;
});

// Global before hook
beforeEach(() => {
  // Reset state before each test
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.clearSessionStorage();
});

// Global after hook
afterEach(() => {
  // Cleanup after each test
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.clearSessionStorage();
});

// Global configuration
Cypress.config('defaultCommandTimeout', 10000);
Cypress.config('requestTimeout', 10000);
Cypress.config('responseTimeout', 10000);
Cypress.config('pageLoadTimeout', 30000);
