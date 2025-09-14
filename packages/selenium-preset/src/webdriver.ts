/**
 * Selenium WebDriver utilities
 */

import { Builder, WebDriver, By, until, Key } from 'selenium-webdriver';
import { EnvironmentUtils } from '@your-org/ui-testing-core';

/**
 * WebDriver manager for Selenium tests
 */
export class WebDriverManager {
  private static instance: WebDriverManager;
  private driver: WebDriver | null = null;
  private envConfig = EnvironmentUtils.getCurrentConfig();

  constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): WebDriverManager {
    if (!WebDriverManager.instance) {
      WebDriverManager.instance = new WebDriverManager();
    }
    return WebDriverManager.instance;
  }

  /**
   * Create WebDriver instance
   */
  async createDriver(browser: string = 'chrome'): Promise<WebDriver> {
    const builder = new Builder();
    
    switch (browser.toLowerCase()) {
      case 'chrome':
        builder.forBrowser('chrome');
        break;
      case 'firefox':
        builder.forBrowser('firefox');
        break;
      case 'safari':
        builder.forBrowser('safari');
        break;
      case 'edge':
        builder.forBrowser('MicrosoftEdge');
        break;
      default:
        builder.forBrowser('chrome');
    }
    
    // Set window size
    builder.setChromeOptions({
      args: [
        `--window-size=${this.envConfig.viewport.width},${this.envConfig.viewport.height}`,
        '--disable-web-security',
        '--disable-features=VizDisplayCompositor'
      ]
    });
    
    this.driver = await builder.build();
    
    // Set timeouts
    await this.driver.manage().setTimeouts({
      implicit: 10000,
      pageLoad: 30000,
      script: 30000
    });
    
    return this.driver;
  }

  /**
   * Get current driver
   */
  getDriver(): WebDriver | null {
    return this.driver;
  }

  /**
   * Quit driver
   */
  async quitDriver(): Promise<void> {
    if (this.driver) {
      await this.driver.quit();
      this.driver = null;
    }
  }

  /**
   * Navigate to URL
   */
  async navigateTo(url: string): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.get(url);
  }

  /**
   * Wait for element to be visible
   */
  async waitForElementVisible(selector: string, timeout: number = 10000): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.wait(until.elementLocated(By.css(selector)), timeout);
    await this.driver.wait(until.elementIsVisible(this.driver.findElement(By.css(selector))), timeout);
  }

  /**
   * Wait for element to be clickable
   */
  async waitForElementClickable(selector: string, timeout: number = 10000): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.wait(until.elementLocated(By.css(selector)), timeout);
    await this.driver.wait(until.elementIsEnabled(this.driver.findElement(By.css(selector))), timeout);
  }

  /**
   * Wait for text to be present in element
   */
  async waitForTextInElement(selector: string, text: string, timeout: number = 10000): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.wait(until.elementLocated(By.css(selector)), timeout);
    await this.driver.wait(until.elementTextContains(this.driver.findElement(By.css(selector)), text), timeout);
  }

  /**
   * Wait for URL to contain text
   */
  async waitForUrlContains(text: string, timeout: number = 10000): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.wait(until.urlContains(text), timeout);
  }

  /**
   * Wait for title to contain text
   */
  async waitForTitleContains(text: string, timeout: number = 10000): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.wait(until.titleContains(text), timeout);
  }

  /**
   * Click element
   */
  async clickElement(selector: string): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    const element = await this.driver.findElement(By.css(selector));
    await element.click();
  }

  /**
   * Type text into element
   */
  async typeText(selector: string, text: string): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    const element = await this.driver.findElement(By.css(selector));
    await element.clear();
    await element.sendKeys(text);
  }

  /**
   * Get element text
   */
  async getElementText(selector: string): Promise<string> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    const element = await this.driver.findElement(By.css(selector));
    return await element.getText();
  }

  /**
   * Get element attribute
   */
  async getElementAttribute(selector: string, attribute: string): Promise<string> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    const element = await this.driver.findElement(By.css(selector));
    return await element.getAttribute(attribute);
  }

  /**
   * Check if element is displayed
   */
  async isElementDisplayed(selector: string): Promise<boolean> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    try {
      const element = await this.driver.findElement(By.css(selector));
      return await element.isDisplayed();
    } catch {
      return false;
    }
  }

  /**
   * Check if element is enabled
   */
  async isElementEnabled(selector: string): Promise<boolean> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    try {
      const element = await this.driver.findElement(By.css(selector));
      return await element.isEnabled();
    } catch {
      return false;
    }
  }

  /**
   * Check if element is selected
   */
  async isElementSelected(selector: string): Promise<boolean> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    try {
      const element = await this.driver.findElement(By.css(selector));
      return await element.isSelected();
    } catch {
      return false;
    }
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    return await this.driver.getTitle();
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    return await this.driver.getCurrentUrl();
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(filename?: string): Promise<string> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    const screenshot = await this.driver.takeScreenshot();
    
    if (filename) {
      const fs = await import('fs/promises');
      await fs.writeFile(filename, screenshot, 'base64');
    }
    
    return screenshot;
  }

  /**
   * Execute JavaScript
   */
  async executeScript(script: string, ...args: any[]): Promise<any> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    return await this.driver.executeScript(script, ...args);
  }

  /**
   * Switch to frame
   */
  async switchToFrame(selector: string): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    const frame = await this.driver.findElement(By.css(selector));
    await this.driver.switchTo().frame(frame);
  }

  /**
   * Switch to default content
   */
  async switchToDefaultContent(): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.switchTo().defaultContent();
  }

  /**
   * Switch to window
   */
  async switchToWindow(handle: string): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.switchTo().window(handle);
  }

  /**
   * Get all window handles
   */
  async getAllWindowHandles(): Promise<string[]> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    return await this.driver.getAllWindowHandles();
  }

  /**
   * Get current window handle
   */
  async getCurrentWindowHandle(): Promise<string> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    return await this.driver.getWindowHandle();
  }

  /**
   * Close current window
   */
  async closeCurrentWindow(): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.close();
  }

  /**
   * Refresh page
   */
  async refreshPage(): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.navigate().refresh();
  }

  /**
   * Go back
   */
  async goBack(): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.navigate().back();
  }

  /**
   * Go forward
   */
  async goForward(): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.navigate().forward();
  }

  /**
   * Scroll to element
   */
  async scrollToElement(selector: string): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    const element = await this.driver.findElement(By.css(selector));
    await this.driver.executeScript('arguments[0].scrollIntoView(true);', element);
  }

  /**
   * Scroll to top
   */
  async scrollToTop(): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.executeScript('window.scrollTo(0, 0);');
  }

  /**
   * Scroll to bottom
   */
  async scrollToBottom(): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    await this.driver.executeScript('window.scrollTo(0, document.body.scrollHeight);');
  }

  /**
   * Press key
   */
  async pressKey(key: string): Promise<void> {
    if (!this.driver) {
      throw new Error('Driver not initialized');
    }
    
    const element = await this.driver.findElement(By.css('body'));
    await element.sendKeys(key);
  }

  /**
   * Press Enter key
   */
  async pressEnter(): Promise<void> {
    await this.pressKey(Key.ENTER);
  }

  /**
   * Press Tab key
   */
  async pressTab(): Promise<void> {
    await this.pressKey(Key.TAB);
  }

  /**
   * Press Escape key
   */
  async pressEscape(): Promise<void> {
    await this.pressKey(Key.ESCAPE);
  }

  /**
   * Press Arrow Up key
   */
  async pressArrowUp(): Promise<void> {
    await this.pressKey(Key.ARROW_UP);
  }

  /**
   * Press Arrow Down key
   */
  async pressArrowDown(): Promise<void> {
    await this.pressKey(Key.ARROW_DOWN);
  }

  /**
   * Press Arrow Left key
   */
  async pressArrowLeft(): Promise<void> {
    await this.pressKey(Key.ARROW_LEFT);
  }

  /**
   * Press Arrow Right key
   */
  async pressArrowRight(): Promise<void> {
    await this.pressKey(Key.ARROW_RIGHT);
  }

  /**
   * Press Space key
   */
  async pressSpace(): Promise<void> {
    await this.pressKey(Key.SPACE);
  }

  /**
   * Press Backspace key
   */
  async pressBackspace(): Promise<void> {
    await this.pressKey(Key.BACK_SPACE);
  }

  /**
   * Press Delete key
   */
  async pressDelete(): Promise<void> {
    await this.pressKey(Key.DELETE);
  }

  /**
   * Press Home key
   */
  async pressHome(): Promise<void> {
    await this.pressKey(Key.HOME);
  }

  /**
   * Press End key
   */
  async pressEnd(): Promise<void> {
    await this.pressKey(Key.END);
  }

  /**
   * Press Page Up key
   */
  async pressPageUp(): Promise<void> {
    await this.pressKey(Key.PAGE_UP);
  }

  /**
   * Press Page Down key
   */
  async pressPageDown(): Promise<void> {
    await this.pressKey(Key.PAGE_DOWN);
  }

  /**
   * Press F1 key
   */
  async pressF1(): Promise<void> {
    await this.pressKey(Key.F1);
  }

  /**
   * Press F2 key
   */
  async pressF2(): Promise<void> {
    await this.pressKey(Key.F2);
  }

  /**
   * Press F3 key
   */
  async pressF3(): Promise<void> {
    await this.pressKey(Key.F3);
  }

  /**
   * Press F4 key
   */
  async pressF4(): Promise<void> {
    await this.pressKey(Key.F4);
  }

  /**
   * Press F5 key
   */
  async pressF5(): Promise<void> {
    await this.pressKey(Key.F5);
  }

  /**
   * Press F6 key
   */
  async pressF6(): Promise<void> {
    await this.pressKey(Key.F6);
  }

  /**
   * Press F7 key
   */
  async pressF7(): Promise<void> {
    await this.pressKey(Key.F7);
  }

  /**
   * Press F8 key
   */
  async pressF8(): Promise<void> {
    await this.pressKey(Key.F8);
  }

  /**
   * Press F9 key
   */
  async pressF9(): Promise<void> {
    await this.pressKey(Key.F9);
  }

  /**
   * Press F10 key
   */
  async pressF10(): Promise<void> {
    await this.pressKey(Key.F10);
  }

  /**
   * Press F11 key
   */
  async pressF11(): Promise<void> {
    await this.pressKey(Key.F11);
  }

  /**
   * Press F12 key
   */
  async pressF12(): Promise<void> {
    await this.pressKey(Key.F12);
  }
}

/**
 * WebDriver utilities
 */
export const WebDriverUtils = {
  /**
   * Get WebDriver manager
   */
  getManager(): WebDriverManager {
    return WebDriverManager.getInstance();
  },

  /**
   * Create driver
   */
  async createDriver(browser?: string): Promise<WebDriver> {
    const manager = WebDriverManager.getInstance();
    return await manager.createDriver(browser);
  },

  /**
   * Quit driver
   */
  async quitDriver(): Promise<void> {
    const manager = WebDriverManager.getInstance();
    await manager.quitDriver();
  },

  /**
   * Get current driver
   */
  getCurrentDriver(): WebDriver | null {
    const manager = WebDriverManager.getInstance();
    return manager.getDriver();
  }
};
