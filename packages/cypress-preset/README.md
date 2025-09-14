# @your-org/ui-testing-cypress-preset

Cypress preset for UI testing standards. This package provides Cypress-specific utilities, configurations, and best practices.

## Features

- **Custom Commands**: Pre-built commands for common testing scenarios
- **Accessibility Testing**: Built-in axe-core integration for comprehensive a11y testing
- **Database Utilities**: Commands for seeding and cleaning test data
- **User Management**: Commands for user creation, login, and logout
- **Global Configuration**: Optimized settings for reliable testing

## Installation

```bash
npm install @your-org/ui-testing-cypress-preset
```

## Usage

### Basic Setup

```typescript
// cypress/support/e2e.ts
import '@your-org/ui-testing-cypress-preset';

describe('Login test', () => {
  it('should login successfully', () => {
    cy.login('user@example.com', 'password123');
    cy.url().should('include', '/dashboard');
  });
});
```

### Accessibility Testing

```typescript
describe('Accessibility test', () => {
  it('should pass accessibility checks', () => {
    cy.visit('/');
    cy.checkAccessibility();
  });
});
```

### Custom Commands

```typescript
describe('User management', () => {
  it('should create and delete user', () => {
    const userData = {
      email: 'test@example.com',
      password: 'password123'
    };
    
    cy.createUser(userData);
    cy.deleteUser(userData.id);
  });
});
```

## Configuration

The preset includes a comprehensive Cypress configuration:

```typescript
// cypress.config.ts
import { defineConfig } from 'cypress';
import { config } from '@your-org/ui-testing-cypress-preset';

export default defineConfig({
  ...config,
  // Your custom configuration
});
```

## API Reference

### Custom Commands

- `cy.login(email, password)`: Login with credentials
- `cy.logout()`: Logout current user
- `cy.createUser(userData)`: Create a new user
- `cy.deleteUser(userId)`: Delete a user
- `cy.seedDatabase()`: Seed test database
- `cy.cleanDatabase()`: Clean test database

### Accessibility Commands

- `cy.checkAccessibility()`: Quick accessibility check
- `cy.checkFormAccessibility()`: Form accessibility check
- `cy.checkNavigationAccessibility()`: Navigation accessibility check
- `cy.checkImageAccessibility()`: Image accessibility check
- `cy.checkLinkAccessibility()`: Link accessibility check
- `cy.checkButtonAccessibility()`: Button accessibility check
- `cy.checkTableAccessibility()`: Table accessibility check
- `cy.checkModalAccessibility()`: Modal accessibility check
- `cy.checkKeyboardNavigation()`: Keyboard navigation check
- `cy.checkColorContrast()`: Color contrast check
- `cy.checkAriaIssues()`: ARIA issues check
- `cy.checkHeadingStructure()`: Heading structure check
- `cy.checkLandmarks()`: Landmark check
- `cy.checkLists()`: List check
- `cy.checkMedia()`: Media check
- `cy.checkText()`: Text check
- `cy.checkForms()`: Form check
- `cy.checkInteractiveElements()`: Interactive element check
- `cy.checkSemanticStructure()`: Semantic structure check
- `cy.checkFocusManagement()`: Focus management check
- `cy.checkScreenReader()`: Screen reader check
- `cy.checkMobileAccessibility()`: Mobile accessibility check
- `cy.checkHighContrast()`: High contrast check
- `cy.checkReducedMotion()`: Reduced motion check
- `cy.checkAllAccessibility()`: Comprehensive accessibility check

## Best Practices

1. Use the provided custom commands for common scenarios
2. Include accessibility testing in your test suite
3. Leverage database utilities for test data management
4. Follow the established naming conventions
5. Use proper error handling and cleanup

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT
