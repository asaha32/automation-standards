/**
 * Test tagging utilities for organizing and filtering tests
 */

export interface TestTag {
  name: string;
  value?: string;
  description?: string;
}

export interface TestMetadata {
  tags: TestTag[];
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  owner?: string;
  description?: string;
  jira?: string;
  requirements?: string[];
}

/**
 * Test tag manager
 */
export class TestTagManager {
  private static instance: TestTagManager;
  private tags: Map<string, TestTag> = new Map();

  constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): TestTagManager {
    if (!TestTagManager.instance) {
      TestTagManager.instance = new TestTagManager();
    }
    return TestTagManager.instance;
  }

  /**
   * Register a tag
   */
  registerTag(tag: TestTag): void {
    this.tags.set(tag.name, tag);
  }

  /**
   * Get a tag by name
   */
  getTag(name: string): TestTag | undefined {
    return this.tags.get(name);
  }

  /**
   * Get all registered tags
   */
  getAllTags(): TestTag[] {
    return Array.from(this.tags.values());
  }

  /**
   * Check if tag exists
   */
  hasTag(name: string): boolean {
    return this.tags.has(name);
  }

  /**
   * Remove a tag
   */
  removeTag(name: string): boolean {
    return this.tags.delete(name);
  }

  /**
   * Clear all tags
   */
  clearTags(): void {
    this.tags.clear();
  }
}

/**
 * Common test tags
 */
export const CommonTags = {
  // Test types
  SMOKE: { name: 'smoke', description: 'Smoke tests for basic functionality' },
  REGRESSION: { name: 'regression', description: 'Regression tests for existing functionality' },
  INTEGRATION: { name: 'integration', description: 'Integration tests between components' },
  E2E: { name: 'e2e', description: 'End-to-end tests for complete user journeys' },
  UNIT: { name: 'unit', description: 'Unit tests for individual components' },
  API: { name: 'api', description: 'API tests for backend services' },
  UI: { name: 'ui', description: 'UI tests for user interface components' },

  // Test priorities
  CRITICAL: { name: 'critical', description: 'Critical tests that must pass' },
  HIGH: { name: 'high', description: 'High priority tests' },
  MEDIUM: { name: 'medium', description: 'Medium priority tests' },
  LOW: { name: 'low', description: 'Low priority tests' },

  // Test categories
  AUTHENTICATION: { name: 'auth', description: 'Authentication and authorization tests' },
  NAVIGATION: { name: 'navigation', description: 'Navigation and routing tests' },
  FORMS: { name: 'forms', description: 'Form validation and submission tests' },
  SEARCH: { name: 'search', description: 'Search functionality tests' },
  FILTERS: { name: 'filters', description: 'Filter and sorting tests' },
  PAGINATION: { name: 'pagination', description: 'Pagination tests' },
  MODALS: { name: 'modals', description: 'Modal and dialog tests' },
  NOTIFICATIONS: { name: 'notifications', description: 'Notification tests' },
  UPLOADS: { name: 'uploads', description: 'File upload tests' },
  DOWNLOADS: { name: 'downloads', description: 'File download tests' },

  // Browser and device tests
  CHROME: { name: 'chrome', description: 'Chrome browser tests' },
  FIREFOX: { name: 'firefox', description: 'Firefox browser tests' },
  SAFARI: { name: 'safari', description: 'Safari browser tests' },
  EDGE: { name: 'edge', description: 'Edge browser tests' },
  MOBILE: { name: 'mobile', description: 'Mobile device tests' },
  TABLET: { name: 'tablet', description: 'Tablet device tests' },
  DESKTOP: { name: 'desktop', description: 'Desktop device tests' },

  // Performance and accessibility
  PERFORMANCE: { name: 'performance', description: 'Performance tests' },
  ACCESSIBILITY: { name: 'a11y', description: 'Accessibility tests' },
  SECURITY: { name: 'security', description: 'Security tests' },
  LOAD: { name: 'load', description: 'Load testing' },
  STRESS: { name: 'stress', description: 'Stress testing' },

  // Environment and data
  STAGING: { name: 'staging', description: 'Staging environment tests' },
  PRODUCTION: { name: 'production', description: 'Production environment tests' },
  MOCK: { name: 'mock', description: 'Tests using mocked data' },
  REAL_DATA: { name: 'real-data', description: 'Tests using real data' },

  // Test status
  FLAKY: { name: 'flaky', description: 'Flaky tests that may fail intermittently' },
  SKIP: { name: 'skip', description: 'Tests to be skipped' },
  MANUAL: { name: 'manual', description: 'Manual tests' },
  AUTOMATED: { name: 'automated', description: 'Automated tests' }
};

/**
 * Test metadata builder
 */
export class TestMetadataBuilder {
  private metadata: TestMetadata;

  constructor() {
    this.metadata = {
      tags: [],
      priority: 'medium',
      category: 'general'
    };
  }

  /**
   * Add a tag
   */
  addTag(tag: TestTag): this {
    this.metadata.tags.push(tag);
    return this;
  }

  /**
   * Add multiple tags
   */
  addTags(tags: TestTag[]): this {
    this.metadata.tags.push(...tags);
    return this;
  }

  /**
   * Set priority
   */
  setPriority(priority: TestMetadata['priority']): this {
    this.metadata.priority = priority;
    return this;
  }

  /**
   * Set category
   */
  setCategory(category: string): this {
    this.metadata.category = category;
    return this;
  }

  /**
   * Set owner
   */
  setOwner(owner: string): this {
    this.metadata.owner = owner;
    return this;
  }

  /**
   * Set description
   */
  setDescription(description: string): this {
    this.metadata.description = description;
    return this;
  }

  /**
   * Set JIRA ticket
   */
  setJira(jira: string): this {
    this.metadata.jira = jira;
    return this;
  }

  /**
   * Set requirements
   */
  setRequirements(requirements: string[]): this {
    this.metadata.requirements = requirements;
    return this;
  }

  /**
   * Build metadata
   */
  build(): TestMetadata {
    return { ...this.metadata };
  }
}

/**
 * Test tag utilities
 */
export const TestTagUtils = {
  /**
   * Get tag manager
   */
  getManager(): TestTagManager {
    return TestTagManager.getInstance();
  },

  /**
   * Create test metadata builder
   */
  createMetadata(): TestMetadataBuilder {
    return new TestMetadataBuilder();
  },

  /**
   * Create a tag
   */
  createTag(name: string, value?: string, description?: string): TestTag {
    return { name, value, description };
  },

  /**
   * Filter tests by tags
   */
  filterByTags(tests: any[], tags: string[]): any[] {
    return tests.filter(test => {
      return tags.every(tag => {
        return test.metadata?.tags?.some((t: TestTag) => t.name === tag);
      });
    });
  },

  /**
   * Filter tests by priority
   */
  filterByPriority(tests: any[], priority: TestMetadata['priority']): any[] {
    return tests.filter(test => test.metadata?.priority === priority);
  },

  /**
   * Filter tests by category
   */
  filterByCategory(tests: any[], category: string): any[] {
    return tests.filter(test => test.metadata?.category === category);
  },

  /**
   * Get all unique tags from tests
   */
  getAllTagsFromTests(tests: any[]): string[] {
    const tagSet = new Set<string>();
    
    tests.forEach(test => {
      test.metadata?.tags?.forEach((tag: TestTag) => {
        tagSet.add(tag.name);
      });
    });
    
    return Array.from(tagSet);
  },

  /**
   * Get all unique categories from tests
   */
  getAllCategoriesFromTests(tests: any[]): string[] {
    const categorySet = new Set<string>();
    
    tests.forEach(test => {
      if (test.metadata?.category) {
        categorySet.add(test.metadata.category);
      }
    });
    
    return Array.from(categorySet);
  },

  /**
   * Get all unique priorities from tests
   */
  getAllPrioritiesFromTests(tests: any[]): string[] {
    const prioritySet = new Set<string>();
    
    tests.forEach(test => {
      if (test.metadata?.priority) {
        prioritySet.add(test.metadata.priority);
      }
    });
    
    return Array.from(prioritySet);
  },

  /**
   * Generate test report by tags
   */
  generateTagReport(tests: any[]): Record<string, any> {
    const report: Record<string, any> = {
      total: tests.length,
      byTag: {},
      byPriority: {},
      byCategory: {}
    };

    // Group by tags
    tests.forEach(test => {
      test.metadata?.tags?.forEach((tag: TestTag) => {
        if (!report.byTag[tag.name]) {
          report.byTag[tag.name] = 0;
        }
        report.byTag[tag.name]++;
      });
    });

    // Group by priority
    tests.forEach(test => {
      const priority = test.metadata?.priority || 'unknown';
      if (!report.byPriority[priority]) {
        report.byPriority[priority] = 0;
      }
      report.byPriority[priority]++;
    });

    // Group by category
    tests.forEach(test => {
      const category = test.metadata?.category || 'unknown';
      if (!report.byCategory[category]) {
        report.byCategory[category] = 0;
      }
      report.byCategory[category]++;
    });

    return report;
  }
};
