/**
 * Custom Cypress commands
 */

/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      login(email: string, password: string): Chainable<Element>;
      logout(): Chainable<Element>;
      createUser(userData: any): Chainable<Element>;
      deleteUser(userId: string): Chainable<Element>;
      seedDatabase(): Chainable<Element>;
      cleanDatabase(): Chainable<Element>;
      checkAccessibility(): Chainable<Element>;
      checkFormAccessibility(): Chainable<Element>;
      checkNavigationAccessibility(): Chainable<Element>;
      checkImageAccessibility(): Chainable<Element>;
      checkLinkAccessibility(): Chainable<Element>;
      checkButtonAccessibility(): Chainable<Element>;
      checkTableAccessibility(): Chainable<Element>;
      checkModalAccessibility(): Chainable<Element>;
      checkKeyboardNavigation(): Chainable<Element>;
      checkColorContrast(): Chainable<Element>;
      checkAriaIssues(): Chainable<Element>;
      checkHeadingStructure(): Chainable<Element>;
      checkLandmarks(): Chainable<Element>;
      checkLists(): Chainable<Element>;
      checkMedia(): Chainable<Element>;
      checkText(): Chainable<Element>;
      checkForms(): Chainable<Element>;
      checkInteractiveElements(): Chainable<Element>;
      checkSemanticStructure(): Chainable<Element>;
      checkFocusManagement(): Chainable<Element>;
      checkScreenReader(): Chainable<Element>;
      checkMobileAccessibility(): Chainable<Element>;
      checkHighContrast(): Chainable<Element>;
      checkReducedMotion(): Chainable<Element>;
      checkAllAccessibility(): Chainable<Element>;
    }
  }
}

// Login command
Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/login');
  cy.get('[data-cy="email-input"]').type(email);
  cy.get('[data-cy="password-input"]').type(password);
  cy.get('[data-cy="login-button"]').click();
  cy.url().should('include', '/dashboard');
});

// Logout command
Cypress.Commands.add('logout', () => {
  cy.get('[data-cy="user-menu"]').click();
  cy.get('[data-cy="logout-button"]').click();
  cy.url().should('include', '/login');
});

// Create user command
Cypress.Commands.add('createUser', (userData: any) => {
  cy.request('POST', '/api/users', userData).then((response) => {
    expect(response.status).to.equal(201);
    return response.body;
  });
});

// Delete user command
Cypress.Commands.add('deleteUser', (userId: string) => {
  cy.request('DELETE', `/api/users/${userId}`).then((response) => {
    expect(response.status).to.equal(200);
  });
});

// Seed database command
Cypress.Commands.add('seedDatabase', () => {
  cy.task('db:seed');
});

// Clean database command
Cypress.Commands.add('cleanDatabase', () => {
  cy.task('db:clean');
});

// Accessibility commands
Cypress.Commands.add('checkAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y();
});

Cypress.Commands.add('checkFormAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y('form', {
    rules: {
      'label': { enabled: true },
      'fieldset': { enabled: true },
      'legend': { enabled: true },
      'required-parent': { enabled: true },
      'required-children': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkNavigationAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y('nav', {
    rules: {
      'landmark-unique': { enabled: true },
      'landmark-roles': { enabled: true },
      'heading-order': { enabled: true },
      'list': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkImageAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y('img', {
    rules: {
      'image-alt': { enabled: true },
      'image-redundant-alt': { enabled: true },
      'object-alt': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkLinkAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y('a', {
    rules: {
      'link-name': { enabled: true },
      'link-in-text-block': { enabled: true },
      'link-purpose': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkButtonAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y('button', {
    rules: {
      'button-name': { enabled: true },
      'button-has-visible-text': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkTableAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y('table', {
    rules: {
      'table-fake-caption': { enabled: true },
      'table-duplicate-name': { enabled: true },
      'table-headers-attr': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkModalAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y('[role="dialog"], [role="alertdialog"]', {
    rules: {
      'aria-modal': { enabled: true },
      'aria-hidden-focus': { enabled: true },
      'focus-trap': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkKeyboardNavigation', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'keyboard-navigation': { enabled: true },
      'focus-order': { enabled: true },
      'focus-visible': { enabled: true },
      'tabindex': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkColorContrast', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'color-contrast': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkAriaIssues', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'aria-allowed-attr': { enabled: true },
      'aria-required-attr': { enabled: true },
      'aria-valid-attr': { enabled: true },
      'aria-valid-attr-value': { enabled: true },
      'aria-required-children': { enabled: true },
      'aria-required-parent': { enabled: true },
      'aria-roles': { enabled: true },
      'aria-unsupported-elements': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkHeadingStructure', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'heading-order': { enabled: true },
      'page-has-heading-one': { enabled: true },
      'page-has-main': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkLandmarks', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'landmark-unique': { enabled: true },
      'landmark-roles': { enabled: true },
      'main': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkLists', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'list': { enabled: true },
      'listitem': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkMedia', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'audio-caption': { enabled: true },
      'video-caption': { enabled: true },
      'video-description': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkText', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'text-alternatives': { enabled: true },
      'text-contrast': { enabled: true },
      'text-spacing': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkForms', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'label': { enabled: true },
      'fieldset': { enabled: true },
      'legend': { enabled: true },
      'required-parent': { enabled: true },
      'required-children': { enabled: true },
      'form-field-multiple-labels': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkInteractiveElements', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'button-name': { enabled: true },
      'link-name': { enabled: true },
      'input-button-name': { enabled: true },
      'input-image-alt': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkSemanticStructure', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'heading-order': { enabled: true },
      'page-has-heading-one': { enabled: true },
      'page-has-main': { enabled: true },
      'landmark-unique': { enabled: true },
      'landmark-roles': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkFocusManagement', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'focus-order': { enabled: true },
      'focus-visible': { enabled: true },
      'tabindex': { enabled: true },
      'aria-hidden-focus': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkScreenReader', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'aria-allowed-attr': { enabled: true },
      'aria-required-attr': { enabled: true },
      'aria-valid-attr': { enabled: true },
      'aria-valid-attr-value': { enabled: true },
      'aria-required-children': { enabled: true },
      'aria-required-parent': { enabled: true },
      'aria-roles': { enabled: true },
      'aria-unsupported-elements': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkMobileAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'touch-target-size': { enabled: true },
      'viewport': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkHighContrast', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'color-contrast': { enabled: true },
      'text-contrast': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkReducedMotion', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    rules: {
      'prefers-reduced-motion': { enabled: true }
    }
  });
});

Cypress.Commands.add('checkAllAccessibility', () => {
  cy.injectAxe();
  cy.checkA11y(undefined, {
    tags: ['wcag2a', 'wcag2aa', 'wcag21aa']
  });
});
