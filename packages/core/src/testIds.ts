/**
 * Test ID utilities for consistent test identification across frameworks
 */

export interface TestIdOptions {
  prefix?: string;
  suffix?: string;
  separator?: string;
  case?: 'camel' | 'kebab' | 'snake' | 'pascal';
}

/**
 * Test ID generator and validator
 */
export class TestIdManager {
  private static instance: TestIdManager;
  private options: TestIdOptions;
  private usedIds: Set<string> = new Set();

  constructor(options: TestIdOptions = {}) {
    this.options = {
      prefix: options.prefix || '',
      suffix: options.suffix || '',
      separator: options.separator || '-',
      case: options.case || 'kebab',
      ...options
    };
  }

  /**
   * Get singleton instance
   */
  static getInstance(options?: TestIdOptions): TestIdManager {
    if (!TestIdManager.instance) {
      TestIdManager.instance = new TestIdManager(options);
    }
    return TestIdManager.instance;
  }

  /**
   * Generate a test ID
   */
  generate(component: string, element?: string, action?: string): string {
    const parts = [component];
    
    if (element) {
      parts.push(element);
    }
    
    if (action) {
      parts.push(action);
    }

    let testId = parts.join(this.options.separator!);
    
    // Apply case transformation
    testId = this.transformCase(testId);
    
    // Add prefix and suffix
    if (this.options.prefix) {
      testId = `${this.options.prefix}${this.options.separator}${testId}`;
    }
    
    if (this.options.suffix) {
      testId = `${testId}${this.options.separator}${this.options.suffix}`;
    }

    // Check for duplicates
    if (this.usedIds.has(testId)) {
      console.warn(`Duplicate test ID generated: ${testId}`);
    }
    
    this.usedIds.add(testId);
    return testId;
  }

  /**
   * Transform case of the test ID
   */
  private transformCase(text: string): string {
    switch (this.options.case) {
      case 'camel':
        return this.toCamelCase(text);
      case 'kebab':
        return this.toKebabCase(text);
      case 'snake':
        return this.toSnakeCase(text);
      case 'pascal':
        return this.toPascalCase(text);
      default:
        return text;
    }
  }

  /**
   * Convert to camelCase
   */
  private toCamelCase(text: string): string {
    return text.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  }

  /**
   * Convert to kebab-case
   */
  private toKebabCase(text: string): string {
    return text.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');
  }

  /**
   * Convert to snake_case
   */
  private toSnakeCase(text: string): string {
    return text.replace(/([A-Z])/g, '_$1').toLowerCase().replace(/^_/, '');
  }

  /**
   * Convert to PascalCase
   */
  private toPascalCase(text: string): string {
    return text.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())
      .replace(/^[a-z]/, letter => letter.toUpperCase());
  }

  /**
   * Validate test ID format
   */
  validate(testId: string): boolean {
    // Basic validation rules
    const rules = [
      /^[a-zA-Z0-9-_]+$/, // Only alphanumeric, hyphens, and underscores
      /^.{1,50}$/, // Length between 1 and 50 characters
      /^[a-zA-Z]/, // Must start with a letter
      /[a-zA-Z0-9]$/ // Must end with alphanumeric
    ];

    return rules.every(rule => rule.test(testId));
  }

  /**
   * Get all used test IDs
   */
  getUsedIds(): string[] {
    return Array.from(this.usedIds);
  }

  /**
   * Clear used test IDs
   */
  clearUsedIds(): void {
    this.usedIds.clear();
  }

  /**
   * Check if test ID is already used
   */
  isUsed(testId: string): boolean {
    return this.usedIds.has(testId);
  }
}

/**
 * Common test ID patterns
 */
export const TestIdPatterns = {
  /**
   * Form elements
   */
  form: {
    container: (formName: string) => `form-${formName}`,
    field: (formName: string, fieldName: string) => `form-${formName}-${fieldName}`,
    button: (formName: string, action: string) => `form-${formName}-${action}-button`,
    error: (formName: string, fieldName: string) => `form-${formName}-${fieldName}-error`,
    success: (formName: string) => `form-${formName}-success`
  },

  /**
   * Navigation elements
   */
  navigation: {
    menu: () => 'navigation-menu',
    item: (itemName: string) => `navigation-${itemName}`,
    toggle: () => 'navigation-toggle',
    brand: () => 'navigation-brand'
  },

  /**
   * Modal elements
   */
  modal: {
    container: (modalName: string) => `modal-${modalName}`,
    header: (modalName: string) => `modal-${modalName}-header`,
    body: (modalName: string) => `modal-${modalName}-body`,
    footer: (modalName: string) => `modal-${modalName}-footer`,
    close: (modalName: string) => `modal-${modalName}-close`,
    confirm: (modalName: string) => `modal-${modalName}-confirm`,
    cancel: (modalName: string) => `modal-${modalName}-cancel`
  },

  /**
   * Data table elements
   */
  table: {
    container: (tableName: string) => `table-${tableName}`,
    header: (tableName: string) => `table-${tableName}-header`,
    body: (tableName: string) => `table-${tableName}-body`,
    row: (tableName: string, index: number) => `table-${tableName}-row-${index}`,
    cell: (tableName: string, row: number, col: number) => `table-${tableName}-cell-${row}-${col}`,
    sort: (tableName: string, column: string) => `table-${tableName}-sort-${column}`,
    filter: (tableName: string, column: string) => `table-${tableName}-filter-${column}`
  },

  /**
   * Button elements
   */
  button: {
    primary: (action: string) => `button-${action}-primary`,
    secondary: (action: string) => `button-${action}-secondary`,
    danger: (action: string) => `button-${action}-danger`,
    icon: (iconName: string) => `button-icon-${iconName}`
  },

  /**
   * Input elements
   */
  input: {
    text: (name: string) => `input-${name}-text`,
    email: (name: string) => `input-${name}-email`,
    password: (name: string) => `input-${name}-password`,
    number: (name: string) => `input-${name}-number`,
    date: (name: string) => `input-${name}-date`,
    file: (name: string) => `input-${name}-file`,
    search: (name: string) => `input-${name}-search`
  },

  /**
   * List elements
   */
  list: {
    container: (listName: string) => `list-${listName}`,
    item: (listName: string, index: number) => `list-${listName}-item-${index}`,
    empty: (listName: string) => `list-${listName}-empty`,
    loading: (listName: string) => `list-${listName}-loading`
  },

  /**
   * Card elements
   */
  card: {
    container: (cardName: string) => `card-${cardName}`,
    header: (cardName: string) => `card-${cardName}-header`,
    body: (cardName: string) => `card-${cardName}-body`,
    footer: (cardName: string) => `card-${cardName}-footer`,
    image: (cardName: string) => `card-${cardName}-image`,
    title: (cardName: string) => `card-${cardName}-title`,
    description: (cardName: string) => `card-${cardName}-description`
  }
};

/**
 * Test ID constants for common elements
 */
export const CommonTestIds = {
  // Navigation
  NAVIGATION_MENU: 'navigation-menu',
  NAVIGATION_TOGGLE: 'navigation-toggle',
  NAVIGATION_BRAND: 'navigation-brand',
  
  // Forms
  LOGIN_FORM: 'login-form',
  LOGIN_EMAIL: 'login-email',
  LOGIN_PASSWORD: 'login-password',
  LOGIN_BUTTON: 'login-button',
  LOGIN_ERROR: 'login-error',
  
  // Buttons
  SUBMIT_BUTTON: 'submit-button',
  CANCEL_BUTTON: 'cancel-button',
  DELETE_BUTTON: 'delete-button',
  EDIT_BUTTON: 'edit-button',
  SAVE_BUTTON: 'save-button',
  
  // Modals
  MODAL_CONTAINER: 'modal-container',
  MODAL_CLOSE: 'modal-close',
  MODAL_CONFIRM: 'modal-confirm',
  MODAL_CANCEL: 'modal-cancel',
  
  // Tables
  DATA_TABLE: 'data-table',
  TABLE_HEADER: 'table-header',
  TABLE_BODY: 'table-body',
  TABLE_ROW: 'table-row',
  TABLE_CELL: 'table-cell',
  
  // Loading states
  LOADING_SPINNER: 'loading-spinner',
  LOADING_SKELETON: 'loading-skeleton',
  LOADING_OVERLAY: 'loading-overlay',
  
  // Error states
  ERROR_MESSAGE: 'error-message',
  ERROR_BOUNDARY: 'error-boundary',
  ERROR_RETRY: 'error-retry',
  
  // Success states
  SUCCESS_MESSAGE: 'success-message',
  SUCCESS_ICON: 'success-icon',
  SUCCESS_BUTTON: 'success-button'
};

/**
 * Test ID utilities
 */
export const TestIdUtils = {
  /**
   * Create a test ID manager
   */
  createManager(options?: TestIdOptions): TestIdManager {
    return new TestIdManager(options);
  },

  /**
   * Generate test ID using patterns
   */
  generate(pattern: string, ...args: string[]): string {
    const manager = TestIdManager.getInstance();
    return manager.generate(pattern, ...args);
  },

  /**
   * Validate test ID
   */
  validate(testId: string): boolean {
    const manager = TestIdManager.getInstance();
    return manager.validate(testId);
  },

  /**
   * Get selector for test ID
   */
  getSelector(testId: string): string {
    return `[data-testid="${testId}"]`;
  },

  /**
   * Extract test ID from selector
   */
  extractFromSelector(selector: string): string | null {
    const match = selector.match(/\[data-testid="([^"]+)"\]/);
    return match ? match[1] : null;
  },

  /**
   * Check if selector is a test ID selector
   */
  isTestIdSelector(selector: string): boolean {
    return /\[data-testid=/.test(selector);
  }
};
