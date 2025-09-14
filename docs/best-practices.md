# Automation Testing Best Practices

## 🎯 Overview

This document outlines the best practices for automation testing using Playwright and TypeScript, ensuring consistent, maintainable, and reliable test automation across your organization.

## 🏗️ Test Architecture

### Page Object Model (POM)

**Use Page Object Model for complex applications:**

```typescript
// ✅ Good: Page Object Model
class LoginPage {
  constructor(private page: Page) {}
  
  async login(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign In' }).click();
  }
}

// ❌ Bad: Direct page interactions in tests
test('login', async ({ page }) => {
  await page.getByLabel('Email').fill('user@example.com');
  await page.getByLabel('Password').fill('password');
  await page.getByRole('button', { name: 'Sign In' }).click();
});
```

### Test Organization

**Organize tests by feature and user journey:**

```typescript
// ✅ Good: Logical grouping
test.describe('User Authentication', () => {
  test.describe('Login Flow', () => {
    test('should login with valid credentials', async ({ page }) => {
      // Test implementation
    });
    
    test('should show error for invalid credentials', async ({ page }) => {
      // Test implementation
    });
  });
  
  test.describe('Registration Flow', () => {
    test('should register new user', async ({ page }) => {
      // Test implementation
    });
  });
});

// ❌ Bad: No logical grouping
test('login test', async ({ page }) => {});
test('register test', async ({ page }) => {});
test('logout test', async ({ page }) => {});
```

## 🎯 Locator Strategy

### Use Semantic Locators

**Prefer accessibility-focused locators:**

```typescript
// ✅ Good: Semantic locators
await page.getByRole('button', { name: 'Submit' }).click();
await page.getByLabel('Email Address').fill('user@example.com');
await page.getByText('Welcome back').toBeVisible();
await page.getByTitle('User Profile').click();

// ❌ Bad: CSS selectors
await page.locator('.btn-submit').click();
await page.locator('#email').fill('user@example.com');
await page.locator('.welcome-message').toBeVisible();
```

### Test ID Strategy

**Use data-testid for complex elements:**

```typescript
// ✅ Good: Test ID for complex elements
await page.getByTestId('user-profile-menu').click();
await page.getByTestId('checkout-button').click();

// ❌ Bad: Complex CSS selectors
await page.locator('.user-menu > .dropdown > .profile-link').click();
await page.locator('.checkout-container .btn-primary').click();
```

### Locator Reuse

**Reuse locators for better maintainability:**

```typescript
// ✅ Good: Reusable locators
class ProductPage {
  readonly addToCartButton = this.page.getByRole('button', { name: 'Add to Cart' });
  readonly productTitle = this.page.getByTestId('product-title');
  readonly price = this.page.getByTestId('product-price');
  
  constructor(private page: Page) {}
}

// ❌ Bad: Repeated locators
test('add product to cart', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).click();
});

test('check product details', async ({ page }) => {
  await page.getByRole('button', { name: 'Add to Cart' }).click();
});
```

## ⏱️ Waiting Strategies

### Use Proper Waiting

**Implement appropriate waiting mechanisms:**

```typescript
// ✅ Good: Proper waiting
test('should load user dashboard', async ({ page }) => {
  await page.goto('/dashboard');
  await page.waitForLoadState('networkidle');
  await expect(page.getByText('Welcome to Dashboard')).toBeVisible();
});

// ❌ Bad: Hardcoded waits
test('should load user dashboard', async ({ page }) => {
  await page.goto('/dashboard');
  await page.waitForTimeout(5000); // Hardcoded wait
  await expect(page.getByText('Welcome to Dashboard')).toBeVisible();
});
```

### Wait for Specific Conditions

**Wait for specific elements or states:**

```typescript
// ✅ Good: Wait for specific conditions
await page.waitForSelector('[data-testid="loading-spinner"]', { state: 'hidden' });
await page.waitForResponse(response => response.url().includes('/api/users'));
await page.waitForFunction(() => window.localStorage.getItem('token'));

// ❌ Bad: Generic waits
await page.waitForTimeout(2000);
await page.waitForLoadState('load');
```

## 🧪 Test Data Management

### Test Data Factories

**Use factories for test data creation:**

```typescript
// ✅ Good: Test data factory
class UserFactory {
  static create(overrides: Partial<User> = {}): User {
    return {
      email: `test-${Date.now()}@example.com`,
      password: 'TestPassword123!',
      firstName: 'Test',
      lastName: 'User',
      role: 'user',
      ...overrides
    };
  }
  
  static createAdmin(): User {
    return this.create({ role: 'admin' });
  }
}

// Usage in tests
test('should create user', async ({ page }) => {
  const user = UserFactory.create({ role: 'admin' });
  await createUser(page, user);
});
```

### Environment-Specific Data

**Use environment-specific test data:**

```typescript
// ✅ Good: Environment-specific data
const testData = {
  users: {
    admin: {
      email: process.env.ADMIN_EMAIL || 'admin@test.com',
      password: process.env.ADMIN_PASSWORD || 'admin123'
    },
    user: {
      email: process.env.USER_EMAIL || 'user@test.com',
      password: process.env.USER_PASSWORD || 'user123'
    }
  }
};

// ❌ Bad: Hardcoded data
const testData = {
  users: {
    admin: {
      email: 'admin@test.com',
      password: 'admin123'
    }
  }
};
```

## 🔒 Security Best Practices

### Credential Management

**Never commit sensitive data:**

```typescript
// ✅ Good: Environment variables
const credentials = {
  email: process.env.TEST_USER_EMAIL,
  password: process.env.TEST_USER_PASSWORD
};

// ❌ Bad: Hardcoded credentials
const credentials = {
  email: 'admin@company.com',
  password: 'SuperSecretPassword123!'
};
```

### Test Data Cleanup

**Clean up test data after tests:**

```typescript
// ✅ Good: Proper cleanup
test.afterEach(async ({ page }) => {
  // Clean up test data
  await page.request.delete('/api/test-data');
  await page.context().clearCookies();
  await page.context().clearPermissions();
});

// ❌ Bad: No cleanup
test('should create user', async ({ page }) => {
  await createUser(page, testUser);
  // No cleanup - test data remains
});
```

## ⚡ Performance Optimization

### Parallel Execution

**Use parallel execution for independent tests:**

```typescript
// ✅ Good: Parallel execution
test.describe.parallel('User Management', () => {
  test('should create user', async ({ page }) => {
    // Test implementation
  });
  
  test('should update user', async ({ page }) => {
    // Test implementation
  });
});

// ❌ Bad: Sequential execution
test.describe('User Management', () => {
  test('should create user', async ({ page }) => {
    // Test implementation
  });
  
  test('should update user', async ({ page }) => {
    // Test implementation
  });
});
```

### Resource Optimization

**Optimize resource usage:**

```typescript
// ✅ Good: Resource optimization
test.beforeEach(async ({ page }) => {
  // Block unnecessary resources
  await page.route('**/*.{png,jpg,jpeg,gif,svg,woff,woff2}', route => route.abort());
  
  // Mock external APIs
  await page.route('**/api/external/**', route => {
    route.fulfill({ status: 200, body: JSON.stringify({ mock: true }) });
  });
});

// ❌ Bad: No resource optimization
test.beforeEach(async ({ page }) => {
  // No optimization - loads all resources
});
```

## 🎨 Code Quality

### TypeScript Best Practices

**Use proper TypeScript patterns:**

```typescript
// ✅ Good: Proper TypeScript
interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
}

class UserService {
  async createUser(user: Omit<User, 'id'>): Promise<User> {
    // Implementation
  }
}

// ❌ Bad: Any types
class UserService {
  async createUser(user: any): Promise<any> {
    // Implementation
  }
}
```

### Error Handling

**Implement proper error handling:**

```typescript
// ✅ Good: Proper error handling
test('should handle API errors gracefully', async ({ page }) => {
  await page.route('**/api/users', route => {
    route.fulfill({ status: 500, body: 'Internal Server Error' });
  });
  
  await page.goto('/users');
  await expect(page.getByText('Error loading users')).toBeVisible();
});

// ❌ Bad: No error handling
test('should load users', async ({ page }) => {
  await page.goto('/users');
  await expect(page.getByText('Users')).toBeVisible();
  // No error handling
});
```

## 📊 Test Reporting

### Descriptive Test Names

**Use descriptive test names:**

```typescript
// ✅ Good: Descriptive names
test('should display error message when user enters invalid email format', async ({ page }) => {
  // Test implementation
});

test('should redirect to dashboard after successful login', async ({ page }) => {
  // Test implementation
});

// ❌ Bad: Vague names
test('login test', async ({ page }) => {
  // Test implementation
});

test('user test', async ({ page }) => {
  // Test implementation
});
```

### Test Documentation

**Document complex test logic:**

```typescript
// ✅ Good: Documented tests
test('should process payment with multiple payment methods', async ({ page }) => {
  // Arrange: Set up test data for different payment methods
  const paymentMethods = ['credit-card', 'paypal', 'apple-pay'];
  
  for (const method of paymentMethods) {
    // Act: Select payment method and process payment
    await page.getByTestId(`payment-method-${method}`).click();
    await page.getByRole('button', { name: 'Pay Now' }).click();
    
    // Assert: Verify payment was processed successfully
    await expect(page.getByText('Payment Successful')).toBeVisible();
  }
});
```

## 🔄 CI/CD Integration

### Test Configuration

**Configure tests for CI/CD:**

```typescript
// ✅ Good: CI/CD optimized config
export default defineConfig({
  timeout: process.env.CI ? 60 * 1000 : 30 * 1000,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  use: {
    trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
    video: process.env.CI ? 'retain-on-failure' : 'off',
  },
});
```

### Environment Management

**Handle different environments:**

```typescript
// ✅ Good: Environment management
const environments = {
  local: 'http://localhost:3000',
  staging: 'https://staging.example.com',
  production: 'https://example.com'
};

const baseURL = environments[process.env.ENVIRONMENT || 'local'];
```

## 🚨 Common Anti-Patterns

### Avoid These Patterns

```typescript
// ❌ Anti-pattern: Hardcoded waits
await page.waitForTimeout(5000);

// ❌ Anti-pattern: Complex CSS selectors
await page.locator('.container > .row > .col-md-6 > .form-group > input').fill('value');

// ❌ Anti-pattern: No error handling
await page.goto('/api/users');
await expect(page.getByText('Users')).toBeVisible();

// ❌ Anti-pattern: Shared state between tests
let sharedUser;

test('create user', async ({ page }) => {
  sharedUser = await createUser(page);
});

test('update user', async ({ page }) => {
  await updateUser(page, sharedUser); // Depends on previous test
});

// ❌ Anti-pattern: No cleanup
test('create data', async ({ page }) => {
  await createTestData(page);
  // No cleanup - data remains
});
```

## 📈 Continuous Improvement

### Regular Reviews

- **Code Reviews**: Regular review of test code
- **Performance Monitoring**: Monitor test execution times
- **Flaky Test Analysis**: Identify and fix flaky tests
- **Coverage Analysis**: Ensure adequate test coverage
- **Best Practice Updates**: Stay updated with latest practices

### Metrics to Track

- **Test Execution Time**: Monitor and optimize
- **Test Success Rate**: Track test reliability
- **Code Coverage**: Ensure adequate coverage
- **Flaky Test Rate**: Minimize flaky tests
- **Maintenance Effort**: Track time spent on test maintenance

---

**Remember**: These best practices are guidelines that should be adapted to your specific project needs. The goal is to create maintainable, reliable, and efficient test automation that provides confidence in your application's quality.
