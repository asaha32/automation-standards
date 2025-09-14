# @your-org/ui-testing-playwright-preset

Playwright preset for UI testing standards. This package provides Playwright-specific utilities, configurations, and best practices.

## Features

- **Enhanced Fixtures**: Custom fixtures for authenticated pages, test data, and more
- **Extended Expect Matchers**: Custom matchers for accessibility, forms, and UI elements
- **Accessibility Testing**: Built-in axe-core integration for comprehensive a11y testing
- **Page Object Support**: Utilities for creating maintainable page objects
- **Test Helpers**: Common testing utilities and patterns

## Installation

```bash
npm install @your-org/ui-testing-playwright-preset
```

## Usage

### Basic Setup

```typescript
import { test, expect } from '@your-org/ui-testing-playwright-preset';

test('Login test', async ({ authenticatedPage }) => {
  await authenticatedPage.goto('/dashboard');
  await expect(authenticatedPage).toHaveTitle(/Dashboard/);
});
```

### Accessibility Testing

```typescript
import { A11yUtils } from '@your-org/ui-testing-playwright-preset';

test('Accessibility test', async ({ page }) => {
  await page.goto('/');
  await A11yUtils.quickCheck(page);
});
```

### Custom Matchers

```typescript
import { expect } from '@your-org/ui-testing-playwright-preset';

test('Form validation', async ({ page }) => {
  const form = page.locator('form');
  await expect(form).toBeValidForm(['email', 'password']);
});
```

## Configuration

The preset includes a comprehensive Playwright configuration that can be extended:

```typescript
// playwright.config.ts
import { defineConfig } from '@playwright/test';
import { config } from '@your-org/ui-testing-playwright-preset';

export default defineConfig({
  ...config,
  // Your custom configuration
});
```

## API Reference

### Fixtures

- `testData`: Provides test user, admin, and product data
- `authenticatedPage`: Pre-authenticated page fixture
- `adminPage`: Pre-authenticated admin page fixture

### Custom Matchers

- `toHaveTestId(expectedTestId)`: Check element has specific test ID
- `toHaveAriaLabel(expectedLabel)`: Check element has ARIA label
- `toHaveRole(expectedRole)`: Check element has specific role
- `toBeAccessible`: Check element is accessible
- `toHaveProperHeadingStructure`: Check page has proper heading structure
- `toBeValidForm(requiredFields)`: Check form is valid
- `toHaveProperFocus`: Check element has proper focus management

### Accessibility Utils

- `A11yUtils.quickCheck(page)`: Quick accessibility check
- `A11yUtils.comprehensiveCheck(page)`: Full accessibility check
- `A11yUtils.formCheck(page)`: Form accessibility check
- `A11yUtils.navigationCheck(page)`: Navigation accessibility check
- `A11yUtils.keyboardCheck(page)`: Keyboard navigation check
- `A11yUtils.contrastCheck(page)`: Color contrast check

## Best Practices

1. Use the provided fixtures for common scenarios
2. Leverage custom matchers for better assertions
3. Include accessibility testing in your test suite
4. Use page objects for complex interactions
5. Follow the established naming conventions

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT
