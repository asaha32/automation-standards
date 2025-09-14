/**
 * Test data management utilities
 */

export interface TestUser {
  id?: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'user' | 'guest';
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TestProduct {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inStock: boolean;
  quantity: number;
  sku: string;
}

export interface TestOrder {
  id?: string;
  userId: string;
  products: Array<{
    productId: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt?: Date;
}

/**
 * Test data factory
 */
export class TestDataFactory {
  private static instance: TestDataFactory;
  private counter = 0;

  constructor() {}

  /**
   * Get singleton instance
   */
  static getInstance(): TestDataFactory {
    if (!TestDataFactory.instance) {
      TestDataFactory.instance = new TestDataFactory();
    }
    return TestDataFactory.instance;
  }

  /**
   * Generate unique identifier
   */
  private generateId(): string {
    return `test-${Date.now()}-${++this.counter}`;
  }

  /**
   * Generate unique email
   */
  private generateEmail(prefix: string = 'test'): string {
    return `${prefix}-${Date.now()}-${++this.counter}@example.com`;
  }

  /**
   * Create test user
   */
  createUser(overrides: Partial<TestUser> = {}): TestUser {
    const timestamp = Date.now();
    const counter = ++this.counter;
    
    return {
      id: this.generateId(),
      email: this.generateEmail('user'),
      password: 'TestPassword123!',
      firstName: 'Test',
      lastName: 'User',
      role: 'user',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      ...overrides
    };
  }

  /**
   * Create admin user
   */
  createAdminUser(overrides: Partial<TestUser> = {}): TestUser {
    return this.createUser({
      email: this.generateEmail('admin'),
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      ...overrides
    });
  }

  /**
   * Create guest user
   */
  createGuestUser(overrides: Partial<TestUser> = {}): TestUser {
    return this.createUser({
      email: this.generateEmail('guest'),
      firstName: 'Guest',
      lastName: 'User',
      role: 'guest',
      isActive: false,
      ...overrides
    });
  }

  /**
   * Create test product
   */
  createProduct(overrides: Partial<TestProduct> = {}): TestProduct {
    const counter = ++this.counter;
    
    return {
      id: this.generateId(),
      name: `Test Product ${counter}`,
      description: `This is a test product ${counter}`,
      price: Math.floor(Math.random() * 1000) + 10,
      category: 'Test Category',
      inStock: true,
      quantity: Math.floor(Math.random() * 100) + 1,
      sku: `TEST-SKU-${counter}`,
      ...overrides
    };
  }

  /**
   * Create test order
   */
  createOrder(userId: string, products: TestProduct[], overrides: Partial<TestOrder> = {}): TestOrder {
    const orderProducts = products.map(product => ({
      productId: product.id!,
      quantity: Math.floor(Math.random() * 5) + 1,
      price: product.price
    }));

    const total = orderProducts.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return {
      id: this.generateId(),
      userId,
      products: orderProducts,
      total,
      status: 'pending',
      createdAt: new Date(),
      ...overrides
    };
  }

  /**
   * Create multiple users
   */
  createUsers(count: number, overrides: Partial<TestUser> = {}): TestUser[] {
    return Array.from({ length: count }, () => this.createUser(overrides));
  }

  /**
   * Create multiple products
   */
  createProducts(count: number, overrides: Partial<TestProduct> = {}): TestProduct[] {
    return Array.from({ length: count }, () => this.createProduct(overrides));
  }

  /**
   * Reset counter
   */
  reset(): void {
    this.counter = 0;
  }
}

/**
 * Test data constants
 */
export const TestDataConstants = {
  // Default users
  DEFAULT_ADMIN: {
    email: 'admin@example.com',
    password: 'AdminPassword123!',
    firstName: 'Admin',
    lastName: 'User',
    role: 'admin' as const
  },
  
  DEFAULT_USER: {
    email: 'user@example.com',
    password: 'UserPassword123!',
    firstName: 'Test',
    lastName: 'User',
    role: 'user' as const
  },
  
  DEFAULT_GUEST: {
    email: 'guest@example.com',
    password: 'GuestPassword123!',
    firstName: 'Guest',
    lastName: 'User',
    role: 'guest' as const
  },

  // Default products
  DEFAULT_PRODUCTS: [
    {
      name: 'Test Product 1',
      description: 'This is test product 1',
      price: 29.99,
      category: 'Electronics',
      sku: 'TEST-001'
    },
    {
      name: 'Test Product 2',
      description: 'This is test product 2',
      price: 49.99,
      category: 'Clothing',
      sku: 'TEST-002'
    },
    {
      name: 'Test Product 3',
      description: 'This is test product 3',
      price: 19.99,
      category: 'Books',
      sku: 'TEST-003'
    }
  ],

  // Test categories
  CATEGORIES: [
    'Electronics',
    'Clothing',
    'Books',
    'Home & Garden',
    'Sports',
    'Toys',
    'Health & Beauty',
    'Automotive'
  ],

  // Order statuses
  ORDER_STATUSES: [
    'pending',
    'processing',
    'shipped',
    'delivered',
    'cancelled'
  ] as const
};

/**
 * Test data utilities
 */
export const TestDataUtils = {
  /**
   * Get test data factory
   */
  getFactory(): TestDataFactory {
    return TestDataFactory.getInstance();
  },

  /**
   * Create test user
   */
  createUser(overrides?: Partial<TestUser>): TestUser {
    return TestDataFactory.getInstance().createUser(overrides);
  },

  /**
   * Create admin user
   */
  createAdminUser(overrides?: Partial<TestUser>): TestUser {
    return TestDataFactory.getInstance().createAdminUser(overrides);
  },

  /**
   * Create guest user
   */
  createGuestUser(overrides?: Partial<TestUser>): TestUser {
    return TestDataFactory.getInstance().createGuestUser(overrides);
  },

  /**
   * Create test product
   */
  createProduct(overrides?: Partial<TestProduct>): TestProduct {
    return TestDataFactory.getInstance().createProduct(overrides);
  },

  /**
   * Create test order
   */
  createOrder(userId: string, products: TestProduct[], overrides?: Partial<TestOrder>): TestOrder {
    return TestDataFactory.getInstance().createOrder(userId, products, overrides);
  },

  /**
   * Generate random string
   */
  generateRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },

  /**
   * Generate random number
   */
  generateRandomNumber(min: number = 0, max: number = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  /**
   * Generate random email
   */
  generateRandomEmail(domain: string = 'example.com'): string {
    const username = this.generateRandomString(8);
    return `${username}@${domain}`;
  },

  /**
   * Generate random phone number
   */
  generateRandomPhoneNumber(): string {
    const areaCode = this.generateRandomNumber(200, 999);
    const exchange = this.generateRandomNumber(200, 999);
    const number = this.generateRandomNumber(1000, 9999);
    return `(${areaCode}) ${exchange}-${number}`;
  },

  /**
   * Clean test data
   */
  cleanTestData(data: any): any {
    if (Array.isArray(data)) {
      return data.map(item => this.cleanTestData(item));
    }
    
    if (data && typeof data === 'object') {
      const cleaned: any = {};
      for (const [key, value] of Object.entries(data)) {
        if (key.startsWith('test-') || key.includes('Test')) {
          continue; // Skip test-specific fields
        }
        cleaned[key] = this.cleanTestData(value);
      }
      return cleaned;
    }
    
    return data;
  }
};
