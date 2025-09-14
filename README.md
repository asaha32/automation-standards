# UI Testing Standards

A comprehensive monorepo for UI testing standards across Playwright, Cypress, and Selenium frameworks with Cursor IDE integration.

## 🚀 Features

- **Multi-Framework Support**: Playwright, Cypress, and Selenium
- **Cursor IDE Integration**: YAML-based rules and configurations
- **Monorepo Architecture**: Modular packages for different frameworks
- **Core Utilities**: Framework-agnostic testing utilities
- **Accessibility Testing**: Built-in axe-core integration
- **CI/CD Ready**: Pre-configured GitHub Actions and Azure Pipelines
- **Starter Templates**: Quick-start templates for each framework
- **Best Practices**: Comprehensive testing standards and guidelines

## 📦 Packages

### Core Package
- **@your-org/ui-testing-core**: Framework-agnostic utilities and helpers

### Framework Presets
- **@your-org/ui-testing-playwright-preset**: Playwright-specific utilities and configurations
- **@your-org/ui-testing-cypress-preset**: Cypress-specific utilities and configurations
- **@your-org/ui-testing-selenium-preset**: Selenium-specific utilities and configurations

## 🛠️ Installation

### For New Projects

```bash
# Playwright
npx create-playwright-ts my-playwright-tests
cd my-playwright-tests
npm install

# Cypress
npx create-cypress-ts my-cypress-tests
cd my-cypress-tests
npm install

# Selenium
npx create-selenium-ts my-selenium-tests
cd my-selenium-tests
npm install
```

### For Existing Projects

```bash
# Install the preset for your framework
npm install @your-org/ui-testing-playwright-preset
# or
npm install @your-org/ui-testing-cypress-preset
# or
npm install @your-org/ui-testing-selenium-preset
```

## 🎯 Quick Start

### Playwright

```typescript
import { test, expect, A11yUtils } from '@your-org/ui-testing-playwright-preset';

test('Login test', async ({ authenticatedPage }) => {
  await authenticatedPage.goto('/dashboard');
  await expect(authenticatedPage).toHaveTitle(/Dashboard/);
});

test('Accessibility test', async ({ page }) => {
  await page.goto('/');
  await A11yUtils.quickCheck(page);
});
```

### Cypress

```typescript
/// <reference types="cypress" />

describe('Login test', () => {
  it('should login successfully', () => {
    cy.login('user@example.com', 'password123');
    cy.url().should('include', '/dashboard');
  });

  it('should pass accessibility checks', () => {
    cy.visit('/');
    cy.checkAccessibility();
  });
});
```

### Selenium

```typescript
import { WebDriverUtils, A11yUtils } from '@your-org/ui-testing-selenium-preset';

describe('Login test', () => {
  let driver: WebDriver;
  
  beforeAll(async () => {
    driver = await WebDriverUtils.createDriver('chrome');
  });
  
  afterAll(async () => {
    await WebDriverUtils.quitDriver();
  });
  
  it('should login successfully', async () => {
    await driver.get('/login');
    await driver.findElement(By.css('[data-cy="email-input"]')).sendKeys('user@example.com');
    await driver.findElement(By.css('[data-cy="password-input"]')).sendKeys('password123');
    await driver.findElement(By.css('[data-cy="login-button"]')).click();
    
    await driver.wait(until.urlContains('/dashboard'));
  });
});
```

## 📁 Project Structure

```
ui-testing-standards/
├── package.json
├── README.md
├── .editorconfig
├── .gitignore
├── tsconfig.base.json
├── eslint.config.mjs
├── prettier.config.cjs
├── .cursorrules.yaml
│
├── rules/                             # Cursor IDE sharable rule packs
│   ├── base.yaml
│   ├── ui.yaml
│   ├── accessibility.yaml
│   ├── reliability.yaml
│   ├── data-and-env.yaml
│   ├── reporting.yaml
│   ├── security.yaml
│   └── presets/
│       ├── playwright.yaml
│       ├── cypress.yaml
│       └── selenium.yaml
│
├── packages/
│   ├── core/                          # Framework-agnostic helpers
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── selectors.ts
│   │   │   ├── waits.ts
│   │   │   ├── retry.ts
│   │   │   ├── testIds.ts
│   │   │   ├── tagging.ts
│   │   │   ├── reporter.ts
│   │   │   ├── env.ts
│   │   │   ├── data.ts
│   │   │   ├── assertions.ts
│   │   │   └── utils.ts
│   │   ├── package.json
│   │   └── README.md
│   │
│   ├── playwright-preset/
│   │   ├── src/
│   │   │   ├── fixtures.ts
│   │   │   ├── expect-extensions.ts
│   │   │   └── axe.ts
│   │   ├── playwright.config.ts
│   │   ├── package.json
│   │   └── README.md
│   │
│   ├── cypress-preset/
│   │   ├── cypress.config.ts
│   │   ├── src/
│   │   │   ├── e2e.ts
│   │   │   ├── commands.ts
│   │   │   ├── support.ts
│   │   │   └── axe.ts
│   │   ├── package.json
│   │   └── README.md
│   │
│   └── selenium-preset/
│       ├── src/
│       │   ├── webdriver.ts
│       │   ├── jest.setup.ts
│       │   └── axe.ts
│       ├── jest.config.ts
│       ├── package.json
│       └── README.md
│
├── templates/                         # App-facing starter templates
│   ├── playwright-ts/
│   ├── cypress-ts/
│   └── selenium-ts/
│
└── ci/
    ├── github-actions/
    │   └── ui-tests.yml
    └── azure-pipelines/
        └── ui-tests.yml
```

## 🔧 Configuration

### Cursor IDE Rules

The monorepo includes YAML-based Cursor rules that can be applied to any project:

```yaml
# .cursorrules.yaml
framework: playwright
extends:
  - base.yaml
  - ui.yaml
  - accessibility.yaml
  - reliability.yaml
```

### Environment Configuration

```typescript
// Environment variables
BASE_URL=http://localhost:3000
API_URL=http://localhost:3000/api
TEST_TIMEOUT=30000
TEST_RETRIES=2
HEADLESS=true
BROWSER=chrome
VIEWPORT_WIDTH=1280
VIEWPORT_HEIGHT=720
```

## 🧪 Testing

### Running Tests

```bash
# Playwright
npm run test
npm run test:ui
npm run test:headed
npm run test:debug

# Cypress
npm run test
npm run test:open
npm run test:headed
npm run test:debug

# Selenium
npm run test
npm run test:watch
npm run test:coverage
npm run test:debug
```

### Accessibility Testing

All frameworks include built-in accessibility testing with axe-core:

```typescript
// Playwright
await A11yUtils.quickCheck(page);

// Cypress
cy.checkAccessibility();

// Selenium
const violations = await A11yUtils.quickCheck(driver);
```

## 🚀 CI/CD

### GitHub Actions

```yaml
# .github/workflows/ui-tests.yml
name: UI Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        framework: [playwright, cypress, selenium]
        browser: [chrome, firefox, safari]
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      - name: Install dependencies
        run: npm ci
      - name: Run tests
        run: npm test
```

### Azure Pipelines

```yaml
# azure-pipelines.yml
trigger:
- main
- develop
pool:
  vmImage: 'ubuntu-latest'
stages:
- stage: Test
  displayName: 'Run UI Tests'
  jobs:
  - job: PlaywrightTests
    displayName: 'Playwright Tests'
    steps:
    - task: NodeTool@0
      inputs:
        versionSpec: '18.x'
    - script: npm ci
    - script: npx playwright test
```

## 📚 Documentation

- [Getting Started](docs/getting-started.md)
- [Best Practices](docs/best-practices.md)
- [API Reference](docs/api-reference.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@your-org.com or join our Slack channel #ui-testing-standards.

## 🙏 Acknowledgments

- [Playwright](https://playwright.dev/) - Modern web testing
- [Cypress](https://www.cypress.io/) - Developer-friendly testing
- [Selenium](https://selenium.dev/) - Cross-browser testing
- [axe-core](https://github.com/dequelabs/axe-core) - Accessibility testing
- [Cursor IDE](https://cursor.sh/) - AI-powered code editor