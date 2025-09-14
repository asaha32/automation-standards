/**
 * Assertion utilities for consistent testing across frameworks
 */

export interface AssertionOptions {
  timeout?: number;
  message?: string;
  soft?: boolean;
}

export interface AssertionResult {
  success: boolean;
  message: string;
  expected?: any;
  actual?: any;
}

/**
 * Custom assertion utilities
 */
export class AssertionUtils {
  /**
   * Assert that a value is truthy
   */
  static assertTruthy(value: any, message?: string): AssertionResult {
    const success = !!value;
    return {
      success,
      message: message || `Expected value to be truthy, but got: ${value}`,
      expected: true,
      actual: value
    };
  }

  /**
   * Assert that a value is falsy
   */
  static assertFalsy(value: any, message?: string): AssertionResult {
    const success = !value;
    return {
      success,
      message: message || `Expected value to be falsy, but got: ${value}`,
      expected: false,
      actual: value
    };
  }

  /**
   * Assert that two values are equal
   */
  static assertEqual(actual: any, expected: any, message?: string): AssertionResult {
    const success = actual === expected;
    return {
      success,
      message: message || `Expected ${expected}, but got ${actual}`,
      expected,
      actual
    };
  }

  /**
   * Assert that two values are not equal
   */
  static assertNotEqual(actual: any, expected: any, message?: string): AssertionResult {
    const success = actual !== expected;
    return {
      success,
      message: message || `Expected values to be different, but both were: ${actual}`,
      expected: `not ${expected}`,
      actual
    };
  }

  /**
   * Assert that a value contains another value
   */
  static assertContains(container: any, item: any, message?: string): AssertionResult {
    let success = false;
    
    if (typeof container === 'string' && typeof item === 'string') {
      success = container.includes(item);
    } else if (Array.isArray(container)) {
      success = container.includes(item);
    } else if (container && typeof container === 'object') {
      success = Object.values(container).includes(item);
    }
    
    return {
      success,
      message: message || `Expected ${container} to contain ${item}`,
      expected: `contains ${item}`,
      actual: container
    };
  }

  /**
   * Assert that a value does not contain another value
   */
  static assertNotContains(container: any, item: any, message?: string): AssertionResult {
    let success = true;
    
    if (typeof container === 'string' && typeof item === 'string') {
      success = !container.includes(item);
    } else if (Array.isArray(container)) {
      success = !container.includes(item);
    } else if (container && typeof container === 'object') {
      success = !Object.values(container).includes(item);
    }
    
    return {
      success,
      message: message || `Expected ${container} not to contain ${item}`,
      expected: `not contains ${item}`,
      actual: container
    };
  }

  /**
   * Assert that a value is greater than another
   */
  static assertGreaterThan(actual: number, expected: number, message?: string): AssertionResult {
    const success = actual > expected;
    return {
      success,
      message: message || `Expected ${actual} to be greater than ${expected}`,
      expected: `> ${expected}`,
      actual
    };
  }

  /**
   * Assert that a value is less than another
   */
  static assertLessThan(actual: number, expected: number, message?: string): AssertionResult {
    const success = actual < expected;
    return {
      success,
      message: message || `Expected ${actual} to be less than ${expected}`,
      expected: `< ${expected}`,
      actual
    };
  }

  /**
   * Assert that a value is greater than or equal to another
   */
  static assertGreaterThanOrEqual(actual: number, expected: number, message?: string): AssertionResult {
    const success = actual >= expected;
    return {
      success,
      message: message || `Expected ${actual} to be greater than or equal to ${expected}`,
      expected: `>= ${expected}`,
      actual
    };
  }

  /**
   * Assert that a value is less than or equal to another
   */
  static assertLessThanOrEqual(actual: number, expected: number, message?: string): AssertionResult {
    const success = actual <= expected;
    return {
      success,
      message: message || `Expected ${actual} to be less than or equal to ${expected}`,
      expected: `<= ${expected}`,
      actual
    };
  }

  /**
   * Assert that a value matches a regular expression
   */
  static assertMatch(actual: string, pattern: RegExp, message?: string): AssertionResult {
    const success = pattern.test(actual);
    return {
      success,
      message: message || `Expected "${actual}" to match pattern ${pattern}`,
      expected: pattern.toString(),
      actual
    };
  }

  /**
   * Assert that a value does not match a regular expression
   */
  static assertNotMatch(actual: string, pattern: RegExp, message?: string): AssertionResult {
    const success = !pattern.test(actual);
    return {
      success,
      message: message || `Expected "${actual}" not to match pattern ${pattern}`,
      expected: `not ${pattern.toString()}`,
      actual
    };
  }

  /**
   * Assert that an array has a specific length
   */
  static assertLength(actual: any[], expected: number, message?: string): AssertionResult {
    const success = actual.length === expected;
    return {
      success,
      message: message || `Expected array to have length ${expected}, but got ${actual.length}`,
      expected,
      actual: actual.length
    };
  }

  /**
   * Assert that an object has a specific property
   */
  static assertHasProperty(obj: any, property: string, message?: string): AssertionResult {
    const success = obj && typeof obj === 'object' && property in obj;
    return {
      success,
      message: message || `Expected object to have property "${property}"`,
      expected: `has property "${property}"`,
      actual: obj
    };
  }

  /**
   * Assert that an object does not have a specific property
   */
  static assertNotHasProperty(obj: any, property: string, message?: string): AssertionResult {
    const success = !obj || typeof obj !== 'object' || !(property in obj);
    return {
      success,
      message: message || `Expected object not to have property "${property}"`,
      expected: `not has property "${property}"`,
      actual: obj
    };
  }

  /**
   * Assert that a function throws an error
   */
  static async assertThrows(
    fn: () => Promise<any> | any,
    expectedError?: string | RegExp | Function,
    message?: string
  ): Promise<AssertionResult> {
    try {
      await fn();
      return {
        success: false,
        message: message || 'Expected function to throw an error',
        expected: 'throws error',
        actual: 'no error thrown'
      };
    } catch (error) {
      if (!expectedError) {
        return {
          success: true,
          message: 'Function threw an error as expected',
          expected: 'throws error',
          actual: error
        };
      }

      let success = false;
      if (typeof expectedError === 'string') {
        success = (error as Error).message.includes(expectedError);
      } else if (expectedError instanceof RegExp) {
        success = expectedError.test((error as Error).message);
      } else if (typeof expectedError === 'function') {
        success = error instanceof expectedError;
      }

      return {
        success,
        message: message || `Expected function to throw ${expectedError}, but got ${error}`,
        expected: expectedError,
        actual: error
      };
    }
  }

  /**
   * Assert that a function does not throw an error
   */
  static async assertNotThrows(
    fn: () => Promise<any> | any,
    message?: string
  ): Promise<AssertionResult> {
    try {
      await fn();
      return {
        success: true,
        message: 'Function did not throw an error as expected',
        expected: 'no error',
        actual: 'no error'
      };
    } catch (error) {
      return {
        success: false,
        message: message || `Expected function not to throw an error, but got: ${error}`,
        expected: 'no error',
        actual: error
      };
    }
  }
}

/**
 * Common assertion patterns
 */
export const AssertionPatterns = {
  /**
   * Assert that a URL contains a specific path
   */
  urlContains: (url: string, path: string): AssertionResult => {
    return AssertionUtils.assertContains(url, path, `Expected URL to contain "${path}"`);
  },

  /**
   * Assert that a title contains specific text
   */
  titleContains: (title: string, text: string): AssertionResult => {
    return AssertionUtils.assertContains(title, text, `Expected title to contain "${text}"`);
  },

  /**
   * Assert that an element is visible
   */
  elementVisible: (element: any): AssertionResult => {
    return AssertionUtils.assertTruthy(element, 'Expected element to be visible');
  },

  /**
   * Assert that an element is hidden
   */
  elementHidden: (element: any): AssertionResult => {
    return AssertionUtils.assertFalsy(element, 'Expected element to be hidden');
  },

  /**
   * Assert that a form is valid
   */
  formValid: (formData: any, requiredFields: string[]): AssertionResult => {
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length === 0) {
      return {
        success: true,
        message: 'Form is valid',
        expected: 'valid form',
        actual: formData
      };
    } else {
      return {
        success: false,
        message: `Form is missing required fields: ${missingFields.join(', ')}`,
        expected: 'valid form',
        actual: formData
      };
    }
  },

  /**
   * Assert that a response has a specific status code
   */
  responseStatus: (status: number, expected: number): AssertionResult => {
    return AssertionUtils.assertEqual(status, expected, `Expected response status ${expected}, but got ${status}`);
  },

  /**
   * Assert that a response has a successful status code
   */
  responseSuccess: (status: number): AssertionResult => {
    const success = status >= 200 && status < 300;
    return {
      success,
      message: `Expected successful status code (200-299), but got ${status}`,
      expected: '200-299',
      actual: status
    };
  }
};

/**
 * Assertion utilities
 */
export const AssertionHelpers = {
  /**
   * Create a custom assertion
   */
  create(
    condition: (actual: any, expected: any) => boolean,
    message: (actual: any, expected: any) => string
  ) {
    return (actual: any, expected: any, customMessage?: string): AssertionResult => {
      const success = condition(actual, expected);
      return {
        success,
        message: customMessage || message(actual, expected),
        expected,
        actual
      };
    };
  },

  /**
   * Combine multiple assertions
   */
  combine(...assertions: AssertionResult[]): AssertionResult {
    const failed = assertions.find(a => !a.success);
    
    if (failed) {
      return failed;
    }
    
    return {
      success: true,
      message: 'All assertions passed',
      expected: 'all pass',
      actual: 'all pass'
    };
  },

  /**
   * Soft assertion (doesn't throw on failure)
   */
  soft(assertion: AssertionResult): AssertionResult {
    return {
      ...assertion,
      // Soft assertions don't throw, they just return the result
    };
  }
};
