/**
 * Environment configuration utilities
 */

export interface EnvironmentConfig {
  baseUrl: string;
  apiUrl: string;
  timeout: number;
  retries: number;
  headless: boolean;
  browser: string;
  viewport: {
    width: number;
    height: number;
  };
  testData: {
    user: {
      email: string;
      password: string;
    };
  };
}

/**
 * Environment manager
 */
export class EnvironmentManager {
  private static instance: EnvironmentManager;
  private config: EnvironmentConfig;

  constructor() {
    this.config = this.loadConfig();
  }

  /**
   * Get singleton instance
   */
  static getInstance(): EnvironmentManager {
    if (!EnvironmentManager.instance) {
      EnvironmentManager.instance = new EnvironmentManager();
    }
    return EnvironmentManager.instance;
  }

  /**
   * Load configuration from environment variables
   */
  private loadConfig(): EnvironmentConfig {
    return {
      baseUrl: process.env.BASE_URL || 'http://localhost:3000',
      apiUrl: process.env.API_URL || 'http://localhost:3000/api',
      timeout: parseInt(process.env.TEST_TIMEOUT || '30000'),
      retries: parseInt(process.env.TEST_RETRIES || '2'),
      headless: process.env.HEADLESS === 'true' || process.env.CI === 'true',
      browser: process.env.BROWSER || 'chrome',
      viewport: {
        width: parseInt(process.env.VIEWPORT_WIDTH || '1280'),
        height: parseInt(process.env.VIEWPORT_HEIGHT || '720')
      },
      testData: {
        user: {
          email: process.env.TEST_USER_EMAIL || 'test@example.com',
          password: process.env.TEST_USER_PASSWORD || 'password123'
        }
      }
    };
  }

  /**
   * Get configuration
   */
  getConfig(): EnvironmentConfig {
    return { ...this.config };
  }

  /**
   * Get specific configuration value
   */
  get<K extends keyof EnvironmentConfig>(key: K): EnvironmentConfig[K] {
    return this.config[key];
  }

  /**
   * Update configuration
   */
  update<K extends keyof EnvironmentConfig>(key: K, value: EnvironmentConfig[K]): void {
    this.config[key] = value;
  }

  /**
   * Check if running in CI
   */
  isCI(): boolean {
    return process.env.CI === 'true';
  }

  /**
   * Check if running in development
   */
  isDevelopment(): boolean {
    return process.env.NODE_ENV === 'development';
  }

  /**
   * Check if running in production
   */
  isProduction(): boolean {
    return process.env.NODE_ENV === 'production';
  }

  /**
   * Get environment name
   */
  getEnvironment(): string {
    return process.env.NODE_ENV || 'development';
  }
}

/**
 * Environment-specific configurations
 */
export const EnvironmentConfigs = {
  development: {
    baseUrl: 'http://localhost:3000',
    apiUrl: 'http://localhost:3000/api',
    timeout: 30000,
    retries: 1,
    headless: false,
    browser: 'chrome',
    viewport: { width: 1280, height: 720 }
  },
  
  staging: {
    baseUrl: 'https://staging.example.com',
    apiUrl: 'https://staging.example.com/api',
    timeout: 60000,
    retries: 2,
    headless: true,
    browser: 'chrome',
    viewport: { width: 1920, height: 1080 }
  },
  
  production: {
    baseUrl: 'https://example.com',
    apiUrl: 'https://example.com/api',
    timeout: 60000,
    retries: 3,
    headless: true,
    browser: 'chrome',
    viewport: { width: 1920, height: 1080 }
  }
};

/**
 * Environment utilities
 */
export const EnvironmentUtils = {
  /**
   * Get environment manager
   */
  getManager(): EnvironmentManager {
    return EnvironmentManager.getInstance();
  },

  /**
   * Get current environment config
   */
  getCurrentConfig(): EnvironmentConfig {
    const manager = EnvironmentManager.getInstance();
    return manager.getConfig();
  },

  /**
   * Check if environment variable is set
   */
  hasEnvVar(name: string): boolean {
    return process.env[name] !== undefined;
  },

  /**
   * Get environment variable with default
   */
  getEnvVar(name: string, defaultValue?: string): string | undefined {
    return process.env[name] || defaultValue;
  },

  /**
   * Get boolean environment variable
   */
  getBooleanEnvVar(name: string, defaultValue: boolean = false): boolean {
    const value = process.env[name];
    if (value === undefined) return defaultValue;
    return value.toLowerCase() === 'true';
  },

  /**
   * Get number environment variable
   */
  getNumberEnvVar(name: string, defaultValue: number): number {
    const value = process.env[name];
    if (value === undefined) return defaultValue;
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? defaultValue : parsed;
  },

  /**
   * Validate required environment variables
   */
  validateRequired(required: string[]): void {
    const missing = required.filter(name => !process.env[name]);
    if (missing.length > 0) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
  },

  /**
   * Get environment-specific configuration
   */
  getEnvironmentConfig(env: string): Partial<EnvironmentConfig> {
    return EnvironmentConfigs[env as keyof typeof EnvironmentConfigs] || {};
  }
};
