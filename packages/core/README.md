# @your-org/ui-testing-core

Core utilities and helpers for UI testing frameworks. This package provides framework-agnostic utilities that can be used across Playwright, Cypress, and Selenium tests.

## Features

- **Selector Management**: Consistent element selection across frameworks
- **Wait Strategies**: Robust waiting mechanisms for reliable tests
- **Test Data**: Factory patterns for generating test data
- **Retry Logic**: Built-in retry mechanisms for flaky operations
- **Test IDs**: Consistent test identification and management
- **Environment Management**: Configuration and environment handling
- **Assertions**: Custom assertion utilities
- **Reporting**: Test result reporting and formatting
- **Tagging**: Test organization and filtering
- **Utilities**: Common helper functions

## Installation

```bash
npm install @your-org/ui-testing-core
```

## Usage

### Selectors

```typescript
import { SelectorBuilder, CommonSelectors } from '@your-org/ui-testing-core';

// Create a selector builder
const loginButton = new SelectorBuilder()
  .testId('login-button')
  .role('button', 'Sign In')
  .css('button[type="submit"]');

// Get the best selector
const bestSelector = loginButton.getBestSelector();

// Use common selectors
const button = CommonSelectors.button('Submit');
const link = CommonSelectors.link('Home');
const input = CommonSelectors.input('email', 'Enter your email');
```

### Wait Strategies

```typescript
import { WaitStrategy, WaitConditions } from '@your-org/ui-testing-core';

// Create a wait strategy
const waitStrategy = new WaitStrategy()
  .forElementVisible('[data-testid="loading"]')
  .forElementHidden('[data-testid="loading"]')
  .forUrlContains('/dashboard');

// Get wait conditions
const conditions = waitStrategy.getConditions();
```

### Test Data

```typescript
import { TestDataFactory, TestDataUtils } from '@your-org/ui-testing-core';

// Create test data
const user = TestDataUtils.createUser({
  email: 'test@example.com',
  role: 'admin'
});

const product = TestDataUtils.createProduct({
  name: 'Test Product',
  price: 29.99
});

// Use factory directly
const factory = TestDataFactory.getInstance();
const users = factory.createUsers(5);
```

### Retry Logic

```typescript
import { RetryUtils, RetryConfigs } from '@your-org/ui-testing-core';

// Execute with retry
const result = await RetryUtils.executeStandard(async () => {
  // Your flaky operation
  return await someOperation();
});

// Execute with custom retry
const result = await RetryUtils.execute(async () => {
  return await someOperation();
}, {
  maxAttempts: 5,
  delay: 2000,
  backoff: 'exponential'
});
```

### Test IDs

```typescript
import { TestIdManager, TestIdPatterns } from '@your-org/ui-testing-core';

// Generate test IDs
const manager = TestIdManager.getInstance();
const testId = manager.generate('login', 'button', 'submit');

// Use patterns
const loginForm = TestIdPatterns.form('login');
const navigation = TestIdPatterns.navigation();
const modal = TestIdPatterns.modal('confirm');
```

### Environment Management

```typescript
import { EnvironmentUtils } from '@your-org/ui-testing-core';

// Get environment configuration
const config = EnvironmentUtils.getCurrentConfig();
const baseUrl = config.baseUrl;
const timeout = config.timeout;

// Check environment
const isCI = EnvironmentUtils.getManager().isCI();
const isDevelopment = EnvironmentUtils.getManager().isDevelopment();
```

### Assertions

```typescript
import { AssertionUtils, AssertionPatterns } from '@your-org/ui-testing-core';

// Custom assertions
const result = AssertionUtils.assertEqual(actual, expected);
const result = AssertionUtils.assertContains(container, item);
const result = AssertionUtils.assertGreaterThan(actual, expected);

// Common patterns
const result = AssertionPatterns.urlContains(url, '/dashboard');
const result = AssertionPatterns.elementVisible(element);
const result = AssertionPatterns.formValid(formData, ['email', 'password']);
```

### Reporting

```typescript
import { ReportUtils, ReportFormatters } from '@your-org/ui-testing-core';

// Create test result
const result = ReportUtils.createResult(
  'Login Test',
  'passed',
  1500,
  undefined,
  undefined,
  { tags: ['smoke', 'auth'] }
);

// Generate report
const reporter = ReportUtils.getReporter();
reporter.addResult(result);
const report = reporter.generateReport();

// Format report
const jsonReport = ReportFormatters.toJSON(report);
const htmlReport = ReportFormatters.toHTML(report);
const csvReport = ReportFormatters.toCSV(report);
```

### Tagging

```typescript
import { TestTagUtils, CommonTags } from '@your-org/ui-testing-core';

// Create test metadata
const metadata = TestTagUtils.createMetadata()
  .addTag(CommonTags.SMOKE)
  .addTag(CommonTags.AUTHENTICATION)
  .setPriority('high')
  .setCategory('auth')
  .setOwner('qa-team')
  .setJira('AUTH-123')
  .build();

// Filter tests by tags
const smokeTests = TestTagUtils.filterByTags(tests, ['smoke']);
const highPriorityTests = TestTagUtils.filterByPriority(tests, 'high');
```

### Utilities

```typescript
import { 
  sleep, 
  generateRandomString, 
  generateRandomEmail,
  formatDate,
  deepClone,
  merge,
  debounce,
  throttle
} from '@your-org/ui-testing-core';

// Sleep
await sleep(1000);

// Generate random data
const randomString = generateRandomString(10);
const randomEmail = generateRandomEmail();

// Format date
const formattedDate = formatDate(new Date(), 'YYYY-MM-DD');

// Object manipulation
const cloned = deepClone(originalObject);
const merged = merge(target, source1, source2);

// Function utilities
const debouncedFn = debounce(fn, 1000);
const throttledFn = throttle(fn, 1000);
```

## Framework Integration

### Playwright

```typescript
import { test, expect } from '@playwright/test';
import { SelectorBuilder, WaitStrategy } from '@your-org/ui-testing-core';

test('Login test', async ({ page }) => {
  const loginButton = new SelectorBuilder()
    .testId('login-button')
    .role('button', 'Sign In');
  
  const selector = loginButton.getBestSelector();
  await page.getByTestId(selector.selector).click();
});
```

### Cypress

```typescript
import { SelectorBuilder } from '@your-org/ui-testing-core';

describe('Login test', () => {
  it('should login successfully', () => {
    const loginButton = new SelectorBuilder()
      .testId('login-button')
      .role('button', 'Sign In');
    
    const selector = loginButton.getBestSelector();
    cy.get(selector.selector).click();
  });
});
```

### Selenium

```typescript
import { Builder, By } from 'selenium-webdriver';
import { SelectorBuilder } from '@your-org/ui-testing-core';

describe('Login test', () => {
  it('should login successfully', async () => {
    const driver = await new Builder().forBrowser('chrome').build();
    const loginButton = new SelectorBuilder()
      .testId('login-button')
      .role('button', 'Sign In');
    
    const selector = loginButton.getBestSelector();
    await driver.findElement(By.css(selector.selector)).click();
  });
});
```

## API Reference

### SelectorBuilder

- `id(id: string, description?: string)`: Add ID selector
- `css(selector: string, description?: string)`: Add CSS selector
- `xpath(xpath: string, description?: string)`: Add XPath selector
- `text(text: string, description?: string)`: Add text selector
- `role(role: string, name?: string, description?: string)`: Add role selector
- `label(label: string, description?: string)`: Add label selector
- `testId(testId: string, description?: string)`: Add test ID selector
- `getBestSelector()`: Get the best selector based on priority
- `getSelectors()`: Get all selectors
- `clear()`: Clear all selectors

### WaitStrategy

- `forElementVisible(selector: string, options?: WaitOptions)`: Wait for element to be visible
- `forElementHidden(selector: string, options?: WaitOptions)`: Wait for element to be hidden
- `forElementClickable(selector: string, options?: WaitOptions)`: Wait for element to be clickable
- `forElementContainsText(selector: string, text: string, options?: WaitOptions)`: Wait for element to contain text
- `forUrlContains(path: string, options?: WaitOptions)`: Wait for URL to contain path
- `forTitleContains(text: string, options?: WaitOptions)`: Wait for page title to contain text
- `forNetworkIdle(options?: WaitOptions)`: Wait for network to be idle
- `forCustom(condition: string, options?: WaitOptions)`: Wait for custom condition

### TestDataFactory

- `createUser(overrides?: Partial<TestUser>)`: Create test user
- `createAdminUser(overrides?: Partial<TestUser>)`: Create admin user
- `createGuestUser(overrides?: Partial<TestUser>)`: Create guest user
- `createProduct(overrides?: Partial<TestProduct>)`: Create test product
- `createOrder(userId: string, products: TestProduct[], overrides?: Partial<TestOrder>)`: Create test order
- `createUsers(count: number, overrides?: Partial<TestUser>)`: Create multiple users
- `createProducts(count: number, overrides?: Partial<TestProduct>)`: Create multiple products

### RetryManager

- `execute<T>(fn: () => Promise<T>, options?: RetryOptions)`: Execute function with retry logic
- `getInstance(options?: RetryOptions)`: Get singleton instance

### TestIdManager

- `generate(component: string, element?: string, action?: string)`: Generate test ID
- `validate(testId: string)`: Validate test ID format
- `getUsedIds()`: Get all used test IDs
- `clearUsedIds()`: Clear used test IDs
- `isUsed(testId: string)`: Check if test ID is already used

### EnvironmentManager

- `getConfig()`: Get configuration
- `get<K>(key: K)`: Get specific configuration value
- `update<K>(key: K, value: EnvironmentConfig[K])`: Update configuration
- `isCI()`: Check if running in CI
- `isDevelopment()`: Check if running in development
- `isProduction()`: Check if running in production
- `getEnvironment()`: Get environment name

### AssertionUtils

- `assertTruthy(value: any, message?: string)`: Assert value is truthy
- `assertFalsy(value: any, message?: string)`: Assert value is falsy
- `assertEqual(actual: any, expected: any, message?: string)`: Assert values are equal
- `assertNotEqual(actual: any, expected: any, message?: string)`: Assert values are not equal
- `assertContains(container: any, item: any, message?: string)`: Assert container contains item
- `assertNotContains(container: any, item: any, message?: string)`: Assert container does not contain item
- `assertGreaterThan(actual: number, expected: number, message?: string)`: Assert actual is greater than expected
- `assertLessThan(actual: number, expected: number, message?: string)`: Assert actual is less than expected
- `assertMatch(actual: string, pattern: RegExp, message?: string)`: Assert string matches pattern
- `assertNotMatch(actual: string, pattern: RegExp, message?: string)`: Assert string does not match pattern
- `assertLength(actual: any[], expected: number, message?: string)`: Assert array has specific length
- `assertHasProperty(obj: any, property: string, message?: string)`: Assert object has property
- `assertNotHasProperty(obj: any, property: string, message?: string)`: Assert object does not have property
- `assertThrows(fn: () => Promise<any> | any, expectedError?: string | RegExp | Function, message?: string)`: Assert function throws error
- `assertNotThrows(fn: () => Promise<any> | any, message?: string)`: Assert function does not throw error

### TestReporter

- `startRun()`: Start test run
- `endRun()`: End test run
- `addResult(result: TestResult)`: Add test result
- `addSuite(suite: TestSuite)`: Add test suite
- `getResults()`: Get test results
- `getSuites()`: Get test suites
- `generateReport(environment?: any, metadata?: any)`: Generate test report
- `clear()`: Clear results

### TestTagManager

- `registerTag(tag: TestTag)`: Register a tag
- `getTag(name: string)`: Get tag by name
- `getAllTags()`: Get all registered tags
- `hasTag(name: string)`: Check if tag exists
- `removeTag(name: string)`: Remove a tag
- `clearTags()`: Clear all tags

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](../../LICENSE) file for details.

## Support

For support, email support@your-org.com or join our Slack channel #ui-testing-standards.
