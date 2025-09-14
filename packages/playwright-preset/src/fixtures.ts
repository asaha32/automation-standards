/**
 * Playwright fixtures for enhanced testing capabilities
 */

import { test as base, expect } from '@playwright/test';
import { TestDataFactory, EnvironmentUtils } from '@your-org/ui-testing-core';

// Extend the base test with custom fixtures
export const test = base.extend<{
  testData: {
    user: any;
    admin: any;
    product: any;
  };
  authenticatedPage: any;
  adminPage: any;
}>({
  // Test data fixture
  testData: async ({}, use) => {
    const factory = TestDataFactory.getInstance();
    
    const testData = {
      user: factory.createUser(),
      admin: factory.createAdminUser(),
      product: factory.createProduct()
    };
    
    await use(testData);
  },
  
  // Authenticated page fixture
  authenticatedPage: async ({ browser, testData }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    // Login as test user
    await page.goto('/login');
    await page.getByLabel('Email').fill(testData.user.email);
    await page.getByLabel('Password').fill(testData.user.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for successful login
    await expect(page).toHaveURL(/.*dashboard/);
    
    await use(page);
    
    await context.close();
  },
  
  // Admin page fixture
  adminPage: async ({ browser, testData }, use) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    // Login as admin user
    await page.goto('/login');
    await page.getByLabel('Email').fill(testData.admin.email);
    await page.getByLabel('Password').fill(testData.admin.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for successful login
    await expect(page).toHaveURL(/.*admin/);
    
    await use(page);
    
    await context.close();
  }
});

// Export the enhanced test and expect
export { expect };

// Re-export base test utilities
export { 
  test as baseTest,
  expect as baseExpect
} from '@playwright/test';
