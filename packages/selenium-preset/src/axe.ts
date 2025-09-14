/**
 * Selenium axe integration
 */

import { WebDriver } from 'selenium-webdriver';
import { WebDriverManager } from './webdriver';

/**
 * Accessibility testing utilities for Selenium
 */
export class AxeUtils {
  /**
   * Inject axe-core into the page
   */
  static async injectAxe(driver: WebDriver): Promise<void> {
    const axeScript = `
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/axe-core@4.8.2/axe.min.js';
      document.head.appendChild(script);
    `;
    
    await driver.executeScript(axeScript);
    
    // Wait for axe to load
    await driver.sleep(1000);
  }
  
  /**
   * Check accessibility violations
   */
  static async checkAccessibility(
    driver: WebDriver,
    options?: {
      include?: string[];
      exclude?: string[];
      rules?: string[];
      tags?: string[];
    }
  ): Promise<any[]> {
    await this.injectAxe(driver);
    
    const axeOptions = {
      include: options?.include || [document],
      exclude: options?.exclude || [],
      rules: options?.rules || {},
      tags: options?.tags || ['wcag2a', 'wcag2aa']
    };
    
    const violations = await driver.executeScript(`
      return new Promise((resolve) => {
        axe.run(${JSON.stringify(axeOptions)}, (err, results) => {
          if (err) {
            resolve([]);
          } else {
            resolve(results.violations);
          }
        });
      });
    `);
    
    return violations;
  }
  
  /**
   * Check for critical accessibility issues
   */
  static async checkCriticalAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      tags: ['wcag2a', 'wcag2aa'],
      rules: {
        'color-contrast': { enabled: true },
        'keyboard-navigation': { enabled: true },
        'focus-order': { enabled: true },
        'aria-labels': { enabled: true },
        'heading-order': { enabled: true }
      }
    });
  }
  
  /**
   * Check for form accessibility issues
   */
  static async checkFormAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      include: ['form'],
      rules: {
        'label': { enabled: true },
        'fieldset': { enabled: true },
        'legend': { enabled: true },
        'required-parent': { enabled: true },
        'required-children': { enabled: true }
      }
    });
  }
  
  /**
   * Check for navigation accessibility issues
   */
  static async checkNavigationAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      include: ['nav'],
      rules: {
        'landmark-unique': { enabled: true },
        'landmark-roles': { enabled: true },
        'heading-order': { enabled: true },
        'list': { enabled: true }
      }
    });
  }
  
  /**
   * Check for image accessibility issues
   */
  static async checkImageAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      include: ['img'],
      rules: {
        'image-alt': { enabled: true },
        'image-redundant-alt': { enabled: true },
        'object-alt': { enabled: true }
      }
    });
  }
  
  /**
   * Check for link accessibility issues
   */
  static async checkLinkAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      include: ['a'],
      rules: {
        'link-name': { enabled: true },
        'link-in-text-block': { enabled: true },
        'link-purpose': { enabled: true }
      }
    });
  }
  
  /**
   * Check for button accessibility issues
   */
  static async checkButtonAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      include: ['button'],
      rules: {
        'button-name': { enabled: true },
        'button-has-visible-text': { enabled: true }
      }
    });
  }
  
  /**
   * Check for table accessibility issues
   */
  static async checkTableAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      include: ['table'],
      rules: {
        'table-fake-caption': { enabled: true },
        'table-duplicate-name': { enabled: true },
        'table-headers-attr': { enabled: true }
      }
    });
  }
  
  /**
   * Check for modal accessibility issues
   */
  static async checkModalAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      include: ['[role="dialog"]', '[role="alertdialog"]'],
      rules: {
        'aria-modal': { enabled: true },
        'aria-hidden-focus': { enabled: true },
        'focus-trap': { enabled: true }
      }
    });
  }
  
  /**
   * Check for keyboard navigation issues
   */
  static async checkKeyboardNavigation(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'keyboard-navigation': { enabled: true },
        'focus-order': { enabled: true },
        'focus-visible': { enabled: true },
        'tabindex': { enabled: true }
      }
    });
  }
  
  /**
   * Check for color contrast issues
   */
  static async checkColorContrast(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'color-contrast': { enabled: true }
      }
    });
  }
  
  /**
   * Check for ARIA issues
   */
  static async checkAriaIssues(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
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
  }
  
  /**
   * Check for heading structure issues
   */
  static async checkHeadingStructure(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'heading-order': { enabled: true },
        'page-has-heading-one': { enabled: true },
        'page-has-main': { enabled: true }
      }
    });
  }
  
  /**
   * Check for landmark issues
   */
  static async checkLandmarks(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'landmark-unique': { enabled: true },
        'landmark-roles': { enabled: true },
        'main': { enabled: true }
      }
    });
  }
  
  /**
   * Check for list issues
   */
  static async checkLists(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'list': { enabled: true },
        'listitem': { enabled: true }
      }
    });
  }
  
  /**
   * Check for media issues
   */
  static async checkMedia(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'audio-caption': { enabled: true },
        'video-caption': { enabled: true },
        'video-description': { enabled: true }
      }
    });
  }
  
  /**
   * Check for text issues
   */
  static async checkText(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'text-alternatives': { enabled: true },
        'text-contrast': { enabled: true },
        'text-spacing': { enabled: true }
      }
    });
  }
  
  /**
   * Check for form issues
   */
  static async checkForms(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'label': { enabled: true },
        'fieldset': { enabled: true },
        'legend': { enabled: true },
        'required-parent': { enabled: true },
        'required-children': { enabled: true },
        'form-field-multiple-labels': { enabled: true }
      }
    });
  }
  
  /**
   * Check for interactive element issues
   */
  static async checkInteractiveElements(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'button-name': { enabled: true },
        'link-name': { enabled: true },
        'input-button-name': { enabled: true },
        'input-image-alt': { enabled: true }
      }
    });
  }
  
  /**
   * Check for semantic structure issues
   */
  static async checkSemanticStructure(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'heading-order': { enabled: true },
        'page-has-heading-one': { enabled: true },
        'page-has-main': { enabled: true },
        'landmark-unique': { enabled: true },
        'landmark-roles': { enabled: true }
      }
    });
  }
  
  /**
   * Check for focus management issues
   */
  static async checkFocusManagement(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'focus-order': { enabled: true },
        'focus-visible': { enabled: true },
        'tabindex': { enabled: true },
        'aria-hidden-focus': { enabled: true }
      }
    });
  }
  
  /**
   * Check for screen reader issues
   */
  static async checkScreenReader(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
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
  }
  
  /**
   * Check for mobile accessibility issues
   */
  static async checkMobileAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'touch-target-size': { enabled: true },
        'viewport': { enabled: true }
      }
    });
  }
  
  /**
   * Check for high contrast mode issues
   */
  static async checkHighContrast(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'color-contrast': { enabled: true },
        'text-contrast': { enabled: true }
      }
    });
  }
  
  /**
   * Check for reduced motion issues
   */
  static async checkReducedMotion(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      rules: {
        'prefers-reduced-motion': { enabled: true }
      }
    });
  }
  
  /**
   * Check for all accessibility issues
   */
  static async checkAllAccessibility(driver: WebDriver): Promise<any[]> {
    return await this.checkAccessibility(driver, {
      tags: ['wcag2a', 'wcag2aa', 'wcag21aa']
    });
  }
}

/**
 * Accessibility testing utilities
 */
export const A11yUtils = {
  /**
   * Get axe utils instance
   */
  getUtils(): typeof AxeUtils {
    return AxeUtils;
  },
  
  /**
   * Quick accessibility check
   */
  async quickCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkCriticalAccessibility(driver);
  },
  
  /**
   * Comprehensive accessibility check
   */
  async comprehensiveCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkAllAccessibility(driver);
  },
  
  /**
   * Form accessibility check
   */
  async formCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkFormAccessibility(driver);
  },
  
  /**
   * Navigation accessibility check
   */
  async navigationCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkNavigationAccessibility(driver);
  },
  
  /**
   * Image accessibility check
   */
  async imageCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkImageAccessibility(driver);
  },
  
  /**
   * Link accessibility check
   */
  async linkCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkLinkAccessibility(driver);
  },
  
  /**
   * Button accessibility check
   */
  async buttonCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkButtonAccessibility(driver);
  },
  
  /**
   * Table accessibility check
   */
  async tableCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkTableAccessibility(driver);
  },
  
  /**
   * Modal accessibility check
   */
  async modalCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkModalAccessibility(driver);
  },
  
  /**
   * Keyboard navigation check
   */
  async keyboardCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkKeyboardNavigation(driver);
  },
  
  /**
   * Color contrast check
   */
  async contrastCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkColorContrast(driver);
  },
  
  /**
   * ARIA check
   */
  async ariaCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkAriaIssues(driver);
  },
  
  /**
   * Heading structure check
   */
  async headingCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkHeadingStructure(driver);
  },
  
  /**
   * Landmark check
   */
  async landmarkCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkLandmarks(driver);
  },
  
  /**
   * List check
   */
  async listCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkLists(driver);
  },
  
  /**
   * Media check
   */
  async mediaCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkMedia(driver);
  },
  
  /**
   * Text check
   */
  async textCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkText(driver);
  },
  
  /**
   * Form check
   */
  async formCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkForms(driver);
  },
  
  /**
   * Interactive element check
   */
  async interactiveCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkInteractiveElements(driver);
  },
  
  /**
   * Semantic structure check
   */
  async semanticCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkSemanticStructure(driver);
  },
  
  /**
   * Focus management check
   */
  async focusCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkFocusManagement(driver);
  },
  
  /**
   * Screen reader check
   */
  async screenReaderCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkScreenReader(driver);
  },
  
  /**
   * Mobile accessibility check
   */
  async mobileCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkMobileAccessibility(driver);
  },
  
  /**
   * High contrast check
   */
  async highContrastCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkHighContrast(driver);
  },
  
  /**
   * Reduced motion check
   */
  async reducedMotionCheck(driver: WebDriver): Promise<any[]> {
    await AxeUtils.injectAxe(driver);
    return await AxeUtils.checkReducedMotion(driver);
  }
};
