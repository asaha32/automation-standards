/**
 * Playwright integration with axe-core for accessibility testing
 */

import { Page, Locator } from '@playwright/test';
import { injectAxe, checkA11y, getViolations } from 'axe-playwright';

/**
 * Accessibility testing utilities for Playwright
 */
export class AxeUtils {
  /**
   * Inject axe-core into the page
   */
  static async injectAxe(page: Page): Promise<void> {
    await injectAxe(page);
  }
  
  /**
   * Check accessibility violations on the page
   */
  static async checkAccessibility(
    page: Page,
    options?: {
      include?: string[];
      exclude?: string[];
      rules?: string[];
      tags?: string[];
      threshold?: number;
    }
  ): Promise<void> {
    await checkA11y(page, undefined, options);
  }
  
  /**
   * Check accessibility violations on a specific element
   */
  static async checkElementAccessibility(
    locator: Locator,
    options?: {
      include?: string[];
      exclude?: string[];
      rules?: string[];
      tags?: string[];
      threshold?: number;
    }
  ): Promise<void> {
    await checkA11y(locator, undefined, options);
  }
  
  /**
   * Get accessibility violations without throwing
   */
  static async getAccessibilityViolations(
    page: Page,
    options?: {
      include?: string[];
      exclude?: string[];
      rules?: string[];
      tags?: string[];
    }
  ): Promise<any[]> {
    return await getViolations(page, options);
  }
  
  /**
   * Get accessibility violations for a specific element
   */
  static async getElementAccessibilityViolations(
    locator: Locator,
    options?: {
      include?: string[];
      exclude?: string[];
      rules?: string[];
      tags?: string[];
    }
  ): Promise<any[]> {
    return await getViolations(locator, options);
  }
  
  /**
   * Check for critical accessibility issues
   */
  static async checkCriticalAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      tags: ['wcag2a', 'wcag2aa'],
      rules: [
        'color-contrast',
        'keyboard-navigation',
        'focus-order',
        'aria-labels',
        'heading-order'
      ]
    });
  }
  
  /**
   * Check for form accessibility issues
   */
  static async checkFormAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      include: ['form'],
      rules: [
        'label',
        'fieldset',
        'legend',
        'required-parent',
        'required-children'
      ]
    });
  }
  
  /**
   * Check for navigation accessibility issues
   */
  static async checkNavigationAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      include: ['nav'],
      rules: [
        'landmark-unique',
        'landmark-roles',
        'heading-order',
        'list'
      ]
    });
  }
  
  /**
   * Check for image accessibility issues
   */
  static async checkImageAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      include: ['img'],
      rules: [
        'image-alt',
        'image-redundant-alt',
        'object-alt'
      ]
    });
  }
  
  /**
   * Check for link accessibility issues
   */
  static async checkLinkAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      include: ['a'],
      rules: [
        'link-name',
        'link-in-text-block',
        'link-purpose'
      ]
    });
  }
  
  /**
   * Check for button accessibility issues
   */
  static async checkButtonAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      include: ['button'],
      rules: [
        'button-name',
        'button-has-visible-text'
      ]
    });
  }
  
  /**
   * Check for table accessibility issues
   */
  static async checkTableAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      include: ['table'],
      rules: [
        'table-fake-caption',
        'table-duplicate-name',
        'table-headers-attr'
      ]
    });
  }
  
  /**
   * Check for modal accessibility issues
   */
  static async checkModalAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      include: ['[role="dialog"]', '[role="alertdialog"]'],
      rules: [
        'aria-modal',
        'aria-hidden-focus',
        'focus-trap'
      ]
    });
  }
  
  /**
   * Check for keyboard navigation issues
   */
  static async checkKeyboardNavigation(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'keyboard-navigation',
        'focus-order',
        'focus-visible',
        'tabindex'
      ]
    });
  }
  
  /**
   * Check for color contrast issues
   */
  static async checkColorContrast(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: ['color-contrast']
    });
  }
  
  /**
   * Check for ARIA issues
   */
  static async checkAriaIssues(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'aria-allowed-attr',
        'aria-required-attr',
        'aria-valid-attr',
        'aria-valid-attr-value',
        'aria-required-children',
        'aria-required-parent',
        'aria-roles',
        'aria-unsupported-elements'
      ]
    });
  }
  
  /**
   * Check for heading structure issues
   */
  static async checkHeadingStructure(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'heading-order',
        'page-has-heading-one',
        'page-has-main'
      ]
    });
  }
  
  /**
   * Check for landmark issues
   */
  static async checkLandmarks(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'landmark-unique',
        'landmark-roles',
        'main'
      ]
    });
  }
  
  /**
   * Check for list issues
   */
  static async checkLists(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'list',
        'listitem'
      ]
    });
  }
  
  /**
   * Check for media issues
   */
  static async checkMedia(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'audio-caption',
        'video-caption',
        'video-description'
      ]
    });
  }
  
  /**
   * Check for text issues
   */
  static async checkText(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'text-alternatives',
        'text-contrast',
        'text-spacing'
      ]
    });
  }
  
  /**
   * Check for form issues
   */
  static async checkForms(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'label',
        'fieldset',
        'legend',
        'required-parent',
        'required-children',
        'form-field-multiple-labels'
      ]
    });
  }
  
  /**
   * Check for interactive element issues
   */
  static async checkInteractiveElements(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'button-name',
        'link-name',
        'input-button-name',
        'input-image-alt'
      ]
    });
  }
  
  /**
   * Check for semantic structure issues
   */
  static async checkSemanticStructure(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'heading-order',
        'page-has-heading-one',
        'page-has-main',
        'landmark-unique',
        'landmark-roles'
      ]
    });
  }
  
  /**
   * Check for focus management issues
   */
  static async checkFocusManagement(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'focus-order',
        'focus-visible',
        'tabindex',
        'aria-hidden-focus'
      ]
    });
  }
  
  /**
   * Check for screen reader issues
   */
  static async checkScreenReader(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'aria-allowed-attr',
        'aria-required-attr',
        'aria-valid-attr',
        'aria-valid-attr-value',
        'aria-required-children',
        'aria-required-parent',
        'aria-roles',
        'aria-unsupported-elements'
      ]
    });
  }
  
  /**
   * Check for mobile accessibility issues
   */
  static async checkMobileAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'touch-target-size',
        'viewport'
      ]
    });
  }
  
  /**
   * Check for high contrast mode issues
   */
  static async checkHighContrast(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'color-contrast',
        'text-contrast'
      ]
    });
  }
  
  /**
   * Check for reduced motion issues
   */
  static async checkReducedMotion(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
      rules: [
        'prefers-reduced-motion'
      ]
    });
  }
  
  /**
   * Check for all accessibility issues
   */
  static async checkAllAccessibility(page: Page): Promise<void> {
    await this.checkAccessibility(page, {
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
  async quickCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkCriticalAccessibility(page);
  },
  
  /**
   * Comprehensive accessibility check
   */
  async comprehensiveCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkAllAccessibility(page);
  },
  
  /**
   * Form accessibility check
   */
  async formCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkFormAccessibility(page);
  },
  
  /**
   * Navigation accessibility check
   */
  async navigationCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkNavigationAccessibility(page);
  },
  
  /**
   * Image accessibility check
   */
  async imageCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkImageAccessibility(page);
  },
  
  /**
   * Link accessibility check
   */
  async linkCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkLinkAccessibility(page);
  },
  
  /**
   * Button accessibility check
   */
  async buttonCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkButtonAccessibility(page);
  },
  
  /**
   * Table accessibility check
   */
  async tableCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkTableAccessibility(page);
  },
  
  /**
   * Modal accessibility check
   */
  async modalCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkModalAccessibility(page);
  },
  
  /**
   * Keyboard navigation check
   */
  async keyboardCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkKeyboardNavigation(page);
  },
  
  /**
   * Color contrast check
   */
  async contrastCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkColorContrast(page);
  },
  
  /**
   * ARIA check
   */
  async ariaCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkAriaIssues(page);
  },
  
  /**
   * Heading structure check
   */
  async headingCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkHeadingStructure(page);
  },
  
  /**
   * Landmark check
   */
  async landmarkCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkLandmarks(page);
  },
  
  /**
   * List check
   */
  async listCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkLists(page);
  },
  
  /**
   * Media check
   */
  async mediaCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkMedia(page);
  },
  
  /**
   * Text check
   */
  async textCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkText(page);
  },
  
  /**
   * Form check
   */
  async formCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkForms(page);
  },
  
  /**
   * Interactive element check
   */
  async interactiveCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkInteractiveElements(page);
  },
  
  /**
   * Semantic structure check
   */
  async semanticCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkSemanticStructure(page);
  },
  
  /**
   * Focus management check
   */
  async focusCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkFocusManagement(page);
  },
  
  /**
   * Screen reader check
   */
  async screenReaderCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkScreenReader(page);
  },
  
  /**
   * Mobile accessibility check
   */
  async mobileCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkMobileAccessibility(page);
  },
  
  /**
   * High contrast check
   */
  async highContrastCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkHighContrast(page);
  },
  
  /**
   * Reduced motion check
   */
  async reducedMotionCheck(page: Page): Promise<void> {
    await AxeUtils.injectAxe(page);
    await AxeUtils.checkReducedMotion(page);
  }
};
