/**
 * Selector utilities for consistent element selection across frameworks
 */

export interface SelectorOptions {
  timeout?: number;
  visible?: boolean;
  enabled?: boolean;
}

export interface SelectorResult {
  selector: string;
  strategy: 'id' | 'css' | 'xpath' | 'text' | 'role' | 'label' | 'testid';
  description: string;
}

/**
 * Generate consistent selectors across different frameworks
 */
export class SelectorBuilder {
  private selectors: SelectorResult[] = [];

  /**
   * Add an ID selector
   */
  id(id: string, description?: string): this {
    this.selectors.push({
      selector: `#${id}`,
      strategy: 'id',
      description: description || `Element with ID: ${id}`
    });
    return this;
  }

  /**
   * Add a CSS selector
   */
  css(selector: string, description?: string): this {
    this.selectors.push({
      selector,
      strategy: 'css',
      description: description || `CSS selector: ${selector}`
    });
    return this;
  }

  /**
   * Add an XPath selector
   */
  xpath(xpath: string, description?: string): this {
    this.selectors.push({
      selector: xpath,
      strategy: 'xpath',
      description: description || `XPath: ${xpath}`
    });
    return this;
  }

  /**
   * Add a text-based selector
   */
  text(text: string, description?: string): this {
    this.selectors.push({
      selector: text,
      strategy: 'text',
      description: description || `Text: ${text}`
    });
    return this;
  }

  /**
   * Add a role-based selector
   */
  role(role: string, name?: string, description?: string): this {
    const selector = name ? `${role}[name="${name}"]` : role;
    this.selectors.push({
      selector,
      strategy: 'role',
      description: description || `Role: ${selector}`
    });
    return this;
  }

  /**
   * Add a label-based selector
   */
  label(label: string, description?: string): this {
    this.selectors.push({
      selector: label,
      strategy: 'label',
      description: description || `Label: ${label}`
    });
    return this;
  }

  /**
   * Add a test ID selector
   */
  testId(testId: string, description?: string): this {
    this.selectors.push({
      selector: `[data-testid="${testId}"]`,
      strategy: 'testid',
      description: description || `Test ID: ${testId}`
    });
    return this;
  }

  /**
   * Get all selectors
   */
  getSelectors(): SelectorResult[] {
    return [...this.selectors];
  }

  /**
   * Get the best selector (prefer ID > CSS > XPath)
   */
  getBestSelector(): SelectorResult | null {
    const priority = ['id', 'testid', 'css', 'role', 'label', 'text', 'xpath'];
    
    for (const strategy of priority) {
      const selector = this.selectors.find(s => s.strategy === strategy);
      if (selector) {
        return selector;
      }
    }
    
    return this.selectors[0] || null;
  }

  /**
   * Clear all selectors
   */
  clear(): this {
    this.selectors = [];
    return this;
  }
}

/**
 * Common selector patterns
 */
export const CommonSelectors = {
  /**
   * Button selectors
   */
  button: (text?: string) => {
    const builder = new SelectorBuilder();
    if (text) {
      builder.text(text, `Button with text: ${text}`);
    }
    return builder.role('button', text);
  },

  /**
   * Link selectors
   */
  link: (text?: string) => {
    const builder = new SelectorBuilder();
    if (text) {
      builder.text(text, `Link with text: ${text}`);
    }
    return builder.role('link', text);
  },

  /**
   * Input selectors
   */
  input: (type?: string, placeholder?: string) => {
    const builder = new SelectorBuilder();
    if (type) {
      builder.css(`input[type="${type}"]`, `Input of type: ${type}`);
    }
    if (placeholder) {
      builder.css(`input[placeholder="${placeholder}"]`, `Input with placeholder: ${placeholder}`);
    }
    return builder;
  },

  /**
   * Form selectors
   */
  form: (id?: string) => {
    const builder = new SelectorBuilder();
    if (id) {
      builder.id(id, `Form with ID: ${id}`);
    }
    return builder.css('form', 'Form element');
  },

  /**
   * Heading selectors
   */
  heading: (level: number, text?: string) => {
    const builder = new SelectorBuilder();
    builder.css(`h${level}`, `Heading level ${level}`);
    if (text) {
      builder.text(text, `Heading with text: ${text}`);
    }
    return builder;
  },

  /**
   * Navigation selectors
   */
  navigation: () => {
    const builder = new SelectorBuilder();
    return builder.role('navigation', undefined, 'Navigation element');
  },

  /**
   * Menu selectors
   */
  menu: () => {
    const builder = new SelectorBuilder();
    return builder.role('menu', undefined, 'Menu element');
  }
};

/**
 * Generate selectors for common UI patterns
 */
export const UIPatterns = {
  /**
   * Login form selectors
   */
  loginForm: () => ({
    email: new SelectorBuilder()
      .testId('email-input')
      .css('input[type="email"]')
      .label('Email')
      .css('input[name="email"]'),
    password: new SelectorBuilder()
      .testId('password-input')
      .css('input[type="password"]')
      .label('Password')
      .css('input[name="password"]'),
    submit: new SelectorBuilder()
      .testId('login-button')
      .role('button', 'Sign In')
      .css('button[type="submit"]')
      .text('Sign In')
  }),

  /**
   * Navigation menu selectors
   */
  navigationMenu: () => ({
    menu: new SelectorBuilder()
      .testId('navigation-menu')
      .role('navigation')
      .css('nav'),
    home: new SelectorBuilder()
      .testId('home-link')
      .role('link', 'Home')
      .text('Home'),
    about: new SelectorBuilder()
      .testId('about-link')
      .role('link', 'About')
      .text('About'),
    contact: new SelectorBuilder()
      .testId('contact-link')
      .role('link', 'Contact')
      .text('Contact')
  }),

  /**
   * Data table selectors
   */
  dataTable: () => ({
    table: new SelectorBuilder()
      .testId('data-table')
      .css('table')
      .role('table'),
    header: new SelectorBuilder()
      .testId('table-header')
      .css('thead')
      .role('rowgroup'),
    body: new SelectorBuilder()
      .testId('table-body')
      .css('tbody')
      .role('rowgroup'),
    row: (index?: number) => {
      const builder = new SelectorBuilder();
      if (index !== undefined) {
        builder.css(`tbody tr:nth-child(${index + 1})`, `Table row ${index + 1}`);
      }
      return builder.css('tbody tr').role('row');
    }
  })
};

/**
 * Accessibility-focused selectors
 */
export const A11ySelectors = {
  /**
   * Get element by accessible name
   */
  byName: (name: string) => {
    const builder = new SelectorBuilder();
    return builder.css(`[aria-label="${name}"]`)
      .css(`[aria-labelledby*="${name}"]`)
      .text(name);
  },

  /**
   * Get element by role
   */
  byRole: (role: string, name?: string) => {
    const builder = new SelectorBuilder();
    if (name) {
      builder.css(`[role="${role}"][aria-label="${name}"]`);
    }
    return builder.css(`[role="${role}"]`);
  },

  /**
   * Get form field by label
   */
  byLabel: (label: string) => {
    const builder = new SelectorBuilder();
    return builder.css(`label:contains("${label}") + input`)
      .css(`label:contains("${label}") + select`)
      .css(`label:contains("${label}") + textarea`);
  }
};
