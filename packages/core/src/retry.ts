/**
 * Retry utilities for handling flaky operations
 */

export interface RetryOptions {
  maxAttempts?: number;
  delay?: number;
  backoff?: 'linear' | 'exponential';
  maxDelay?: number;
  retryCondition?: (error: Error) => boolean;
}

export interface RetryResult<T> {
  success: boolean;
  result?: T;
  error?: Error;
  attempts: number;
  totalTime: number;
}

/**
 * Retry mechanism for handling flaky operations
 */
export class RetryManager {
  private static instance: RetryManager;
  private defaultOptions: RetryOptions;

  constructor(defaultOptions: RetryOptions = {}) {
    this.defaultOptions = {
      maxAttempts: 3,
      delay: 1000,
      backoff: 'exponential',
      maxDelay: 10000,
      ...defaultOptions
    };
  }

  /**
   * Get singleton instance
   */
  static getInstance(options?: RetryOptions): RetryManager {
    if (!RetryManager.instance) {
      RetryManager.instance = new RetryManager(options);
    }
    return RetryManager.instance;
  }

  /**
   * Execute function with retry logic
   */
  async execute<T>(
    fn: () => Promise<T>,
    options: RetryOptions = {}
  ): Promise<RetryResult<T>> {
    const config = { ...this.defaultOptions, ...options };
    const startTime = Date.now();
    let lastError: Error;
    let attempts = 0;

    for (let attempt = 1; attempt <= config.maxAttempts!; attempt++) {
      attempts = attempt;
      
      try {
        const result = await fn();
        return {
          success: true,
          result,
          attempts,
          totalTime: Date.now() - startTime
        };
      } catch (error) {
        lastError = error as Error;
        
        // Check if we should retry
        if (config.retryCondition && !config.retryCondition(lastError)) {
          break;
        }
        
        // Don't wait after the last attempt
        if (attempt < config.maxAttempts!) {
          const delay = this.calculateDelay(attempt, config);
          await this.sleep(delay);
        }
      }
    }

    return {
      success: false,
      error: lastError!,
      attempts,
      totalTime: Date.now() - startTime
    };
  }

  /**
   * Calculate delay based on attempt and backoff strategy
   */
  private calculateDelay(attempt: number, config: RetryOptions): number {
    const baseDelay = config.delay || 1000;
    const maxDelay = config.maxDelay || 10000;
    
    let delay: number;
    
    switch (config.backoff) {
      case 'linear':
        delay = baseDelay * attempt;
        break;
      case 'exponential':
        delay = baseDelay * Math.pow(2, attempt - 1);
        break;
      default:
        delay = baseDelay;
    }
    
    return Math.min(delay, maxDelay);
  }

  /**
   * Sleep for specified milliseconds
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

/**
 * Common retry conditions
 */
export const RetryConditions = {
  /**
   * Retry on network errors
   */
  networkError: (error: Error): boolean => {
    const networkErrors = [
      'ECONNRESET',
      'ENOTFOUND',
      'ECONNREFUSED',
      'ETIMEDOUT',
      'Network Error',
      'fetch failed'
    ];
    
    return networkErrors.some(networkError => 
      error.message.includes(networkError)
    );
  },

  /**
   * Retry on timeout errors
   */
  timeoutError: (error: Error): boolean => {
    return error.message.includes('timeout') || 
           error.message.includes('Timeout');
  },

  /**
   * Retry on element not found errors
   */
  elementNotFound: (error: Error): boolean => {
    return error.message.includes('element not found') ||
           error.message.includes('Element not found') ||
           error.message.includes('No such element');
  },

  /**
   * Retry on assertion errors
   */
  assertionError: (error: Error): boolean => {
    return error.message.includes('AssertionError') ||
           error.message.includes('expect') ||
           error.message.includes('Expected');
  },

  /**
   * Retry on any error (default)
   */
  anyError: (): boolean => true,

  /**
   * Never retry
   */
  never: (): boolean => false
};

/**
 * Retry configurations for common scenarios
 */
export const RetryConfigs = {
  /**
   * Quick retry for fast operations
   */
  quick: {
    maxAttempts: 2,
    delay: 500,
    backoff: 'linear' as const
  },

  /**
   * Standard retry for normal operations
   */
  standard: {
    maxAttempts: 3,
    delay: 1000,
    backoff: 'exponential' as const
  },

  /**
   * Patient retry for slow operations
   */
  patient: {
    maxAttempts: 5,
    delay: 2000,
    backoff: 'exponential' as const,
    maxDelay: 30000
  },

  /**
   * Network retry for network operations
   */
  network: {
    maxAttempts: 3,
    delay: 1000,
    backoff: 'exponential' as const,
    retryCondition: RetryConditions.networkError
  },

  /**
   * UI retry for UI operations
   */
  ui: {
    maxAttempts: 3,
    delay: 1000,
    backoff: 'exponential' as const,
    retryCondition: RetryConditions.elementNotFound
  }
};

/**
 * Retry utilities
 */
export const RetryUtils = {
  /**
   * Get retry manager
   */
  getManager(options?: RetryOptions): RetryManager {
    return RetryManager.getInstance(options);
  },

  /**
   * Execute with retry
   */
  async execute<T>(
    fn: () => Promise<T>,
    options?: RetryOptions
  ): Promise<T> {
    const manager = RetryManager.getInstance();
    const result = await manager.execute(fn, options);
    
    if (result.success) {
      return result.result!;
    } else {
      throw result.error;
    }
  },

  /**
   * Execute with quick retry
   */
  async executeQuick<T>(fn: () => Promise<T>): Promise<T> {
    return this.execute(fn, RetryConfigs.quick);
  },

  /**
   * Execute with standard retry
   */
  async executeStandard<T>(fn: () => Promise<T>): Promise<T> {
    return this.execute(fn, RetryConfigs.standard);
  },

  /**
   * Execute with patient retry
   */
  async executePatient<T>(fn: () => Promise<T>): Promise<T> {
    return this.execute(fn, RetryConfigs.patient);
  },

  /**
   * Execute with network retry
   */
  async executeNetwork<T>(fn: () => Promise<T>): Promise<T> {
    return this.execute(fn, RetryConfigs.network);
  },

  /**
   * Execute with UI retry
   */
  async executeUI<T>(fn: () => Promise<T>): Promise<T> {
    return this.execute(fn, RetryConfigs.ui);
  },

  /**
   * Create retry decorator
   */
  retry(options?: RetryOptions) {
    return function (target: any, propertyName: string, descriptor: PropertyDescriptor) {
      const method = descriptor.value;
      
      descriptor.value = async function (...args: any[]) {
        const manager = RetryManager.getInstance();
        const result = await manager.execute(() => method.apply(this, args), options);
        
        if (result.success) {
          return result.result;
        } else {
          throw result.error;
        }
      };
    };
  }
};
