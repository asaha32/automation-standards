# Getting Started with Automation Standards

## 🎯 Overview

This guide will help you get started with the Automation Standards framework for Playwright testing and Cursor IDE. The framework provides standardized configurations, best practices, and tools to ensure consistent automation testing across your organization.

## 🚀 Quick Start

### For New Projects

1. **Install the automation standards package:**
   ```bash
   npm install @your-org/automation-standards --save-dev
   ```

2. **Initialize standards in your project:**
   ```bash
   npx automation-standards init
   ```

3. **Install Playwright browsers:**
   ```bash
   npm run install-browsers
   ```

4. **Run your first test:**
   ```bash
   npm run test
   ```

### For Existing Projects

1. **Install the package:**
   ```bash
   npm install @your-org/automation-standards --save-dev
   ```

2. **Migrate your existing setup:**
   ```bash
   npx automation-standards migrate
   ```

3. **Validate your configuration:**
   ```bash
   npx automation-standards validate
   ```

## 📁 Project Structure

After initialization, your project will have the following structure:

```
your-project/
├── .cursor/                    # Cursor IDE configurations
│   ├── .cursorrules           # AI assistant rules
│   ├── settings.json          # Workspace settings
│   ├── keybindings.json       # Custom keybindings
│   └── tasks.json             # Task definitions
├── tests/                      # Test files
│   ├── pages/                 # Page Object Model classes
│   ├── utils/                 # Utility functions
│   ├── fixtures/              # Test fixtures
│   ├── data/                  # Test data
│   └── example.spec.ts        # Example test file
├── configs/                    # Configuration files
│   ├── playwright.config.ts   # Playwright configuration
│   ├── eslint.config.js       # ESLint configuration
│   ├── prettier.config.js     # Prettier configuration
│   ├── tsconfig.json          # TypeScript configuration
│   ├── global-setup.ts        # Global test setup
│   └── global-teardown.ts     # Global test teardown
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
└── package.json               # Updated with scripts and dependencies
```

## ⚙️ Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```bash
# Copy the example file
cp .env.example .env
```

Update the values in `.env`:

```env
BASE_URL=http://localhost:3000
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=password123
CI=false
HEADLESS=true
TEST_TIMEOUT=30000
EXPECT_TIMEOUT=5000
```

### Playwright Configuration

The `playwright.config.ts` file is pre-configured with:

- **Multi-browser support**: Chromium, Firefox, WebKit
- **Mobile testing**: Mobile Chrome and Safari
- **Parallel execution**: Optimized for CI/CD
- **Reporting**: HTML, JSON, and JUnit reports
- **Screenshots and videos**: On failure
- **Global setup/teardown**: For test environment management

### Cursor IDE Setup

The `.cursor/` directory contains:

- **`.cursorrules`**: AI assistant rules for automation testing
- **`settings.json`**: Workspace-specific settings
- **`keybindings.json`**: Custom keyboard shortcuts
- **`tasks.json`**: Predefined tasks for testing

## 🧪 Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';

test.describe('User Authentication', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('should login with valid credentials', async ({ page }) => {
    // Use recommended locators
    await page.getByLabel('Email').fill('user@example.com');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Use web-first assertions
    await expect(page.getByText('Welcome')).toBeVisible();
  });
});
```

### Page Object Model

Create page objects in `tests/pages/`:

```typescript
// tests/pages/LoginPage.ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  constructor(private page: Page) {
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}
```

### Test Data Management

Create test data in `tests/data/`:

```typescript
// tests/data/test-users.ts
export const testUsers = {
  admin: {
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  },
  user: {
    email: 'user@example.com',
    password: 'user123',
    role: 'user'
  }
};
```

## 🛠️ Available Scripts

The framework provides several npm scripts:

```bash
# Testing
npm run test              # Run all tests
npm run test:ui           # Run tests with UI
npm run test:headed       # Run tests in headed mode
npm run test:debug        # Run tests in debug mode

# Setup
npm run install-browsers  # Install Playwright browsers

# Code Quality
npm run lint              # Run ESLint
npm run format            # Format code with Prettier
npm run type-check        # Run TypeScript type checking

# Validation
npx automation-standards validate  # Validate configuration
```

## 🔧 Cursor IDE Integration

### AI Assistant Rules

The `.cursorrules` file provides AI assistant with:

- **Playwright best practices**: Proper locator usage, waiting strategies
- **TypeScript standards**: Type safety and code quality
- **Test structure**: Page Object Model and test organization
- **Error handling**: Proper error handling and logging

### Custom Tasks

Use `Ctrl+Shift+P` and search for tasks:

- **Playwright: Test** - Run tests
- **Playwright: Debug** - Debug tests
- **Playwright: UI** - Open test UI
- **Lint** - Run ESLint
- **Format** - Format code

### Keyboard Shortcuts

- `Ctrl+Shift+R` - Run tests
- `Ctrl+Shift+D` - Debug tests
- `Ctrl+Shift+U` - Open test UI
- `Ctrl+Shift+L` - Run linting
- `Ctrl+Shift+F` - Format code

## 🚀 CI/CD Integration

### GitHub Actions

Copy the GitHub Actions template:

```bash
cp templates/ci-cd/github-actions.yml .github/workflows/
```

### Jenkins

Copy the Jenkins pipeline:

```bash
cp templates/ci-cd/Jenkinsfile .
```

### Azure DevOps

Copy the Azure DevOps pipeline:

```bash
cp templates/ci-cd/azure-pipelines.yml azure-pipelines.yml
```

## 📚 Best Practices

### Test Organization

- **Group related tests**: Use `test.describe()` for logical grouping
- **Use descriptive names**: Test names should clearly describe the expected behavior
- **Follow AAA pattern**: Arrange, Act, Assert
- **Keep tests independent**: Tests should not depend on each other

### Locator Strategy

- **Use semantic locators**: `getByRole`, `getByLabel`, `getByText`
- **Avoid CSS selectors**: Use `getByTestId` for complex elements
- **Prefer accessibility**: Choose locators that reflect user behavior
- **Avoid XPath**: Use Playwright's built-in locators instead

### Error Handling

- **Use proper waiting**: `waitForLoadState`, `waitForSelector`
- **Handle async operations**: Use `await` for all async operations
- **Provide clear error messages**: Use descriptive assertion messages
- **Implement retry logic**: For flaky operations

### Performance

- **Run tests in parallel**: Use `test.describe.parallel()`
- **Optimize test data**: Use minimal test data
- **Clean up resources**: Proper cleanup in `afterEach`
- **Use efficient selectors**: Avoid slow selectors

## 🔍 Troubleshooting

### Common Issues

1. **Tests fail in CI but pass locally**
   - Check environment variables
   - Verify browser installation
   - Check network connectivity

2. **Slow test execution**
   - Review waiting strategies
   - Check for unnecessary delays
   - Optimize test data

3. **Flaky tests**
   - Improve waiting strategies
   - Check for race conditions
   - Review test isolation

### Getting Help

- **Documentation**: Check the `docs/` folder
- **Examples**: Look at `examples/` folder
- **Issues**: Report issues on GitHub
- **Discussions**: Join team discussions

## 📖 Next Steps

1. **Read the documentation**: Explore the `docs/` folder
2. **Check examples**: Look at example implementations
3. **Join the community**: Connect with other users
4. **Contribute**: Help improve the standards

## 🆘 Support

- **Documentation**: [docs/](docs/)
- **Issues**: [GitHub Issues](https://github.com/your-org/automation-standards/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-org/automation-standards/discussions)
- **Slack**: #automation-standards

---

**Welcome to Automation Standards!** 🎉

You're now ready to create reliable, maintainable, and efficient automation tests. Follow the best practices, use the provided tools, and don't hesitate to ask for help when needed.
