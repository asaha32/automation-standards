/**
 * Cypress axe integration
 */

import 'cypress-axe';

// Global axe configuration
Cypress.Commands.add('injectAxe', () => {
  cy.injectAxe();
});

Cypress.Commands.add('checkA11y', (context?: string, options?: any) => {
  cy.checkA11y(context, options);
});
