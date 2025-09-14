/// <reference types="cypress" />

describe('Example Tests', () => {
  it('should demonstrate basic functionality', () => {
    cy.visit('/');
    cy.title().should('include', 'Example');
  });

  it('should demonstrate accessibility testing', () => {
    cy.visit('/');
    cy.checkAccessibility();
  });
});
