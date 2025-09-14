/**
 * Extended Playwright expect matchers
 */

import { expect as baseExpect, Page, Locator } from '@playwright/test';
import { AssertionUtils } from '@your-org/ui-testing-core';

// Extend the base expect with custom matchers
export const expect = baseExpect.extend({
  // Custom matcher for checking if element has specific test ID
  toHaveTestId: async (locator: Locator, expectedTestId: string) => {
    const actualTestId = await locator.getAttribute('data-testid');
    
    if (actualTestId !== expectedTestId) {
      return {
        message: () => `Expected element to have test ID "${expectedTestId}", but got "${actualTestId}"`,
        pass: false,
        actual: actualTestId,
        expected: expectedTestId
      };
    }
    
    return {
      message: () => `Expected element not to have test ID "${expectedTestId}"`,
      pass: true,
      actual: actualTestId,
      expected: expectedTestId
    };
  },
  
  // Custom matcher for checking if element has specific ARIA label
  toHaveAriaLabel: async (locator: Locator, expectedLabel: string) => {
    const actualLabel = await locator.getAttribute('aria-label');
    
    if (actualLabel !== expectedLabel) {
      return {
        message: () => `Expected element to have ARIA label "${expectedLabel}", but got "${actualLabel}"`,
        pass: false,
        actual: actualLabel,
        expected: expectedLabel
      };
    }
    
    return {
      message: () => `Expected element not to have ARIA label "${expectedLabel}"`,
      pass: true,
      actual: actualLabel,
      expected: expectedLabel
    };
  },
  
  // Custom matcher for checking if element has specific role
  toHaveRole: async (locator: Locator, expectedRole: string) => {
    const actualRole = await locator.getAttribute('role');
    
    if (actualRole !== expectedRole) {
      return {
        message: () => `Expected element to have role "${expectedRole}", but got "${actualRole}"`,
        pass: false,
        actual: actualRole,
        expected: expectedRole
      };
    }
    
    return {
      message: () => `Expected element not to have role "${expectedRole}"`,
      pass: true,
      actual: actualRole,
      expected: expectedRole
    };
  },
  
  // Custom matcher for checking if element is accessible
  toBeAccessible: async (locator: Locator) => {
    const isVisible = await locator.isVisible();
    const isEnabled = await locator.isEnabled();
    const hasRole = await locator.getAttribute('role');
    const hasLabel = await locator.getAttribute('aria-label') || await locator.getAttribute('aria-labelledby');
    
    const issues: string[] = [];
    
    if (!isVisible) {
      issues.push('Element is not visible');
    }
    
    if (!isEnabled) {
      issues.push('Element is not enabled');
    }
    
    if (!hasRole && !hasLabel) {
      issues.push('Element lacks role or label for accessibility');
    }
    
    if (issues.length > 0) {
      return {
        message: () => `Expected element to be accessible, but found issues: ${issues.join(', ')}`,
        pass: false,
        actual: issues,
        expected: 'accessible element'
      };
    }
    
    return {
      message: () => 'Expected element not to be accessible',
      pass: true,
      actual: 'accessible',
      expected: 'accessible element'
    };
  },
  
  // Custom matcher for checking if page has proper heading structure
  toHaveProperHeadingStructure: async (page: Page) => {
    const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
    const headingLevels = await Promise.all(headings.map(h => h.evaluate(el => parseInt(el.tagName.substring(1)))));
    
    const issues: string[] = [];
    
    // Check for missing h1
    if (!headingLevels.includes(1)) {
      issues.push('Page is missing h1 heading');
    }
    
    // Check for proper heading hierarchy
    for (let i = 1; i < headingLevels.length; i++) {
      const current = headingLevels[i];
      const previous = headingLevels[i - 1];
      
      if (current > previous + 1) {
        issues.push(`Heading level ${current} follows heading level ${previous} (should be ${previous + 1} or lower)`);
      }
    }
    
    if (issues.length > 0) {
      return {
        message: () => `Expected page to have proper heading structure, but found issues: ${issues.join(', ')}`,
        pass: false,
        actual: issues,
        expected: 'proper heading structure'
      };
    }
    
    return {
      message: () => 'Expected page not to have proper heading structure',
      pass: true,
      actual: 'proper heading structure',
      expected: 'proper heading structure'
    };
  },
  
  // Custom matcher for checking if form is valid
  toBeValidForm: async (locator: Locator, requiredFields: string[] = []) => {
    const form = locator;
    const issues: string[] = [];
    
    // Check required fields
    for (const field of requiredFields) {
      const fieldLocator = form.locator(`[name="${field}"], [id="${field}"]`);
      const exists = await fieldLocator.count() > 0;
      
      if (!exists) {
        issues.push(`Required field "${field}" is missing`);
        continue;
      }
      
      const isRequired = await fieldLocator.getAttribute('required');
      if (!isRequired) {
        issues.push(`Required field "${field}" is not marked as required`);
      }
    }
    
    // Check for proper form structure
    const hasSubmitButton = await form.locator('button[type="submit"], input[type="submit"]').count() > 0;
    if (!hasSubmitButton) {
      issues.push('Form is missing submit button');
    }
    
    if (issues.length > 0) {
      return {
        message: () => `Expected form to be valid, but found issues: ${issues.join(', ')}`,
        pass: false,
        actual: issues,
        expected: 'valid form'
      };
    }
    
    return {
      message: () => 'Expected form not to be valid',
      pass: true,
      actual: 'valid form',
      expected: 'valid form'
    };
  },
  
  // Custom matcher for checking if element has proper focus management
  toHaveProperFocus: async (locator: Locator) => {
    const isFocusable = await locator.evaluate(el => {
      const tagName = el.tagName.toLowerCase();
      const type = el.getAttribute('type');
      
      // Check if element is naturally focusable
      if (['a', 'button', 'input', 'select', 'textarea'].includes(tagName)) {
        return true;
      }
      
      // Check if element has tabindex
      const tabIndex = el.getAttribute('tabindex');
      if (tabIndex !== null) {
        return true;
      }
      
      return false;
    });
    
    if (!isFocusable) {
      return {
        message: () => 'Expected element to be focusable',
        pass: false,
        actual: 'not focusable',
        expected: 'focusable element'
      };
    }
    
    return {
      message: () => 'Expected element not to be focusable',
      pass: true,
      actual: 'focusable',
      expected: 'focusable element'
    };
  }
});

// Export the enhanced expect
export { expect as enhancedExpect };

// Re-export base expect
export { expect as baseExpect } from '@playwright/test';
