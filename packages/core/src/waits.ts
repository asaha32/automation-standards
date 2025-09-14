/**
 * Waiting utilities for consistent waiting strategies across frameworks
 */

export interface WaitOptions {
  timeout?: number;
  interval?: number;
  message?: string;
}

export interface WaitCondition {
  condition: string;
  timeout?: number;
  message?: string;
}

/**
 * Common wait conditions
 */
export const WaitConditions = {
  /**
   * Element is visible
   */
  elementVisible: (selector: string, options?: WaitOptions): WaitCondition => ({
    condition: 'elementVisible',
    timeout: options?.timeout || 10000,
    message: options?.message || `Element ${selector} should be visible`
  }),

  /**
   * Element is hidden
   */
  elementHidden: (selector: string, options?: WaitOptions): WaitCondition => ({
    condition: 'elementHidden',
    timeout: options?.timeout || 10000,
    message: options?.message || `Element ${selector} should be hidden`
  }),

  /**
   * Element is clickable
   */
  elementClickable: (selector: string, options?: WaitOptions): WaitCondition => ({
    condition: 'elementClickable',
    timeout: options?.timeout || 10000,
    message: options?.message || `Element ${selector} should be clickable`
  }),

  /**
   * Element contains text
   */
  elementContainsText: (selector: string, text: string, options?: WaitOptions): WaitCondition => ({
    condition: 'elementContainsText',
    timeout: options?.timeout || 10000,
    message: options?.message || `Element ${selector} should contain text: ${text}`
  }),

  /**
   * URL contains path
   */
  urlContains: (path: string, options?: WaitOptions): WaitCondition => ({
    condition: 'urlContains',
    timeout: options?.timeout || 10000,
    message: options?.message || `URL should contain: ${path}`
  }),

  /**
   * Page title contains text
   */
  titleContains: (text: string, options?: WaitOptions): WaitCondition => ({
    condition: 'titleContains',
    timeout: options?.timeout || 10000,
    message: options?.message || `Page title should contain: ${text}`
  }),

  /**
   * Network request completed
   */
  networkIdle: (options?: WaitOptions): WaitCondition => ({
    condition: 'networkIdle',
    timeout: options?.timeout || 30000,
    message: options?.message || 'Network should be idle'
  }),

  /**
   * Custom condition
   */
  custom: (condition: string, options?: WaitOptions): WaitCondition => ({
    condition,
    timeout: options?.timeout || 10000,
    message: options?.message || `Custom condition: ${condition}`
  })
};

/**
 * Wait strategy builder
 */
export class WaitStrategy {
  private conditions: WaitCondition[] = [];

  /**
   * Add a wait condition
   */
  add(condition: WaitCondition): this {
    this.conditions.push(condition);
    return this;
  }

  /**
   * Wait for element to be visible
   */
  forElementVisible(selector: string, options?: WaitOptions): this {
    return this.add(WaitConditions.elementVisible(selector, options));
  }

  /**
   * Wait for element to be hidden
   */
  forElementHidden(selector: string, options?: WaitOptions): this {
    return this.add(WaitConditions.elementHidden(selector, options));
  }

  /**
   * Wait for element to be clickable
   */
  forElementClickable(selector: string, options?: WaitOptions): this {
    return this.add(WaitConditions.elementClickable(selector, options));
  }

  /**
   * Wait for element to contain text
   */
  forElementContainsText(selector: string, text: string, options?: WaitOptions): this {
    return this.add(WaitConditions.elementContainsText(selector, text, options));
  }

  /**
   * Wait for URL to contain path
   */
  forUrlContains(path: string, options?: WaitOptions): this {
    return this.add(WaitConditions.urlContains(path, options));
  }

  /**
   * Wait for page title to contain text
   */
  forTitleContains(text: string, options?: WaitOptions): this {
    return this.add(WaitConditions.titleContains(text, options));
  }

  /**
   * Wait for network to be idle
   */
  forNetworkIdle(options?: WaitOptions): this {
    return this.add(WaitConditions.networkIdle(options));
  }

  /**
   * Add custom wait condition
   */
  forCustom(condition: string, options?: WaitOptions): this {
    return this.add(WaitConditions.custom(condition, options));
  }

  /**
   * Get all conditions
   */
  getConditions(): WaitCondition[] {
    return [...this.conditions];
  }

  /**
   * Clear all conditions
   */
  clear(): this {
    this.conditions = [];
    return this;
  }
}

/**
 * Common wait patterns
 */
export const WaitPatterns = {
  /**
   * Wait for page to load completely
   */
  pageLoad: (options?: WaitOptions): WaitCondition[] => [
    WaitConditions.networkIdle(options),
    WaitConditions.elementVisible('body', options)
  ],

  /**
   * Wait for form to be ready
   */
  formReady: (formSelector: string, options?: WaitOptions): WaitCondition[] => [
    WaitConditions.elementVisible(formSelector, options),
    WaitConditions.elementClickable(`${formSelector} button[type="submit"]`, options)
  ],

  /**
   * Wait for navigation to complete
   */
  navigationComplete: (expectedPath: string, options?: WaitOptions): WaitCondition[] => [
    WaitConditions.urlContains(expectedPath, options),
    WaitConditions.networkIdle(options)
  ],

  /**
   * Wait for modal to open
   */
  modalOpen: (modalSelector: string, options?: WaitOptions): WaitCondition[] => [
    WaitConditions.elementVisible(modalSelector, options),
    WaitConditions.elementVisible(`${modalSelector} .modal-content`, options)
  ],

  /**
   * Wait for modal to close
   */
  modalClosed: (modalSelector: string, options?: WaitOptions): WaitCondition[] => [
    WaitConditions.elementHidden(modalSelector, options)
  ],

  /**
   * Wait for data to load
   */
  dataLoaded: (dataSelector: string, options?: WaitOptions): WaitCondition[] => [
    WaitConditions.elementVisible(dataSelector, options),
    WaitConditions.elementContainsText(dataSelector, '', options)
  ],

  /**
   * Wait for API response
   */
  apiResponse: (endpoint: string, options?: WaitOptions): WaitCondition[] => [
    WaitConditions.custom(`apiResponse:${endpoint}`, options)
  ]
};

/**
 * Wait timeout configurations
 */
export const WaitTimeouts = {
  short: 5000,
  medium: 10000,
  long: 30000,
  veryLong: 60000
};

/**
 * Wait interval configurations
 */
export const WaitIntervals = {
  fast: 100,
  normal: 500,
  slow: 1000
};

/**
 * Utility functions for waiting
 */
export const WaitUtils = {
  /**
   * Create a wait strategy
   */
  create(): WaitStrategy {
    return new WaitStrategy();
  },

  /**
   * Get default timeout for condition type
   */
  getDefaultTimeout(condition: string): number {
    const timeouts: Record<string, number> = {
      elementVisible: WaitTimeouts.medium,
      elementHidden: WaitTimeouts.medium,
      elementClickable: WaitTimeouts.medium,
      elementContainsText: WaitTimeouts.medium,
      urlContains: WaitTimeouts.medium,
      titleContains: WaitTimeouts.medium,
      networkIdle: WaitTimeouts.long,
      custom: WaitTimeouts.medium
    };
    
    return timeouts[condition] || WaitTimeouts.medium;
  },

  /**
   * Validate wait condition
   */
  validateCondition(condition: WaitCondition): boolean {
    return !!(
      condition.condition &&
      condition.timeout &&
      condition.timeout > 0 &&
      condition.message
    );
  },

  /**
   * Format wait condition for logging
   */
  formatCondition(condition: WaitCondition): string {
    return `${condition.condition} (timeout: ${condition.timeout}ms) - ${condition.message}`;
  }
};
