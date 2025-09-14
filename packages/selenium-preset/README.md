# @your-org/ui-testing-selenium-preset

Selenium preset for UI testing standards. This package provides Selenium-specific utilities, configurations, and best practices.

## Features

- **WebDriver Management**: Centralized WebDriver instance management
- **Enhanced Utilities**: Common testing utilities and helpers
- **Accessibility Testing**: Built-in axe-core integration for comprehensive a11y testing
- **Page Object Support**: Utilities for creating maintainable page objects
- **Jest Integration**: Pre-configured Jest setup for Selenium tests

## Installation

```bash
npm install @your-org/ui-testing-selenium-preset
```

## Usage

### Basic Setup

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

### Accessibility Testing

```typescript
describe('Accessibility test', () => {
  it('should pass accessibility checks', async () => {
    await driver.get('/');
    const violations = await A11yUtils.quickCheck(driver);
    expect(violations).toHaveLength(0);
  });
});
```

### WebDriver Management

```typescript
import { WebDriverManager } from '@your-org/ui-testing-selenium-preset';

const manager = WebDriverManager.getInstance();

// Create driver
const driver = await manager.createDriver('chrome');

// Navigate
await manager.navigateTo('/login');

// Wait for elements
await manager.waitForElementVisible('[data-cy="login-form"]');

// Interact with elements
await manager.clickElement('[data-cy="login-button"]');
await manager.typeText('[data-cy="email-input"]', 'user@example.com');

// Quit driver
await manager.quitDriver();
```

## Configuration

The preset includes a comprehensive Jest configuration:

```typescript
// jest.config.ts
import { config } from '@your-org/ui-testing-selenium-preset';

export default {
  ...config,
  // Your custom configuration
};
```

## API Reference

### WebDriverManager

- `createDriver(browser?)`: Create WebDriver instance
- `getDriver()`: Get current driver
- `quitDriver()`: Quit current driver
- `navigateTo(url)`: Navigate to URL
- `waitForElementVisible(selector, timeout?)`: Wait for element to be visible
- `waitForElementClickable(selector, timeout?)`: Wait for element to be clickable
- `waitForTextInElement(selector, text, timeout?)`: Wait for text in element
- `waitForUrlContains(text, timeout?)`: Wait for URL to contain text
- `waitForTitleContains(text, timeout?)`: Wait for title to contain text
- `clickElement(selector)`: Click element
- `typeText(selector, text)`: Type text into element
- `getElementText(selector)`: Get element text
- `getElementAttribute(selector, attribute)`: Get element attribute
- `isElementDisplayed(selector)`: Check if element is displayed
- `isElementEnabled(selector)`: Check if element is enabled
- `isElementSelected(selector)`: Check if element is selected
- `getPageTitle()`: Get page title
- `getCurrentUrl()`: Get current URL
- `takeScreenshot(filename?)`: Take screenshot
- `executeScript(script, ...args)`: Execute JavaScript
- `switchToFrame(selector)`: Switch to frame
- `switchToDefaultContent()`: Switch to default content
- `switchToWindow(handle)`: Switch to window
- `getAllWindowHandles()`: Get all window handles
- `getCurrentWindowHandle()`: Get current window handle
- `closeCurrentWindow()`: Close current window
- `refreshPage()`: Refresh page
- `goBack()`: Go back
- `goForward()`: Go forward
- `scrollToElement(selector)`: Scroll to element
- `scrollToTop()`: Scroll to top
- `scrollToBottom()`: Scroll to bottom
- `pressKey(key)`: Press key
- `pressEnter()`: Press Enter key
- `pressTab()`: Press Tab key
- `pressEscape()`: Press Escape key
- `pressArrowUp()`: Press Arrow Up key
- `pressArrowDown()`: Press Arrow Down key
- `pressArrowLeft()`: Press Arrow Left key
- `pressArrowRight()`: Press Arrow Right key
- `pressSpace()`: Press Space key
- `pressBackspace()`: Press Backspace key
- `pressDelete()`: Press Delete key
- `pressHome()`: Press Home key
- `pressEnd()`: Press End key
- `pressPageUp()`: Press Page Up key
- `pressPageDown()`: Press Page Down key
- `pressF1()`: Press F1 key
- `pressF2()`: Press F2 key
- `pressF3()`: Press F3 key
- `pressF4()`: Press F4 key
- `pressF5()`: Press F5 key
- `pressF6()`: Press F6 key
- `pressF7()`: Press F7 key
- `pressF8()`: Press F8 key
- `pressF9()`: Press F9 key
- `pressF10()`: Press F10 key
- `pressF11()`: Press F11 key
- `pressF12()`: Press F12 key

### WebDriverUtils

- `getManager()`: Get WebDriver manager
- `createDriver(browser?)`: Create driver
- `quitDriver()`: Quit driver
- `getCurrentDriver()`: Get current driver

### A11yUtils

- `quickCheck(driver)`: Quick accessibility check
- `comprehensiveCheck(driver)`: Comprehensive accessibility check
- `formCheck(driver)`: Form accessibility check
- `navigationCheck(driver)`: Navigation accessibility check
- `imageCheck(driver)`: Image accessibility check
- `linkCheck(driver)`: Link accessibility check
- `buttonCheck(driver)`: Button accessibility check
- `tableCheck(driver)`: Table accessibility check
- `modalCheck(driver)`: Modal accessibility check
- `keyboardCheck(driver)`: Keyboard navigation check
- `contrastCheck(driver)`: Color contrast check
- `ariaCheck(driver)`: ARIA issues check
- `headingCheck(driver)`: Heading structure check
- `landmarkCheck(driver)`: Landmark check
- `listCheck(driver)`: List check
- `mediaCheck(driver)`: Media check
- `textCheck(driver)`: Text check
- `formCheck(driver)`: Form check
- `interactiveCheck(driver)`: Interactive element check
- `semanticCheck(driver)`: Semantic structure check
- `focusCheck(driver)`: Focus management check
- `screenReaderCheck(driver)`: Screen reader check
- `mobileCheck(driver)`: Mobile accessibility check
- `highContrastCheck(driver)`: High contrast check
- `reducedMotionCheck(driver)`: Reduced motion check

## Best Practices

1. Use the WebDriverManager for centralized driver management
2. Include accessibility testing in your test suite
3. Use proper waiting strategies instead of hardcoded delays
4. Follow the established naming conventions
5. Use page objects for complex interactions
6. Implement proper cleanup in teardown methods

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT
