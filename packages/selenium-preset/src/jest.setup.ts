/**
 * Jest setup file for Selenium tests
 */

import { WebDriverManager } from './webdriver';

// Global setup
beforeAll(async () => {
  // Setup before all tests
  console.log('Setting up Selenium tests...');
});

// Global teardown
afterAll(async () => {
  // Cleanup after all tests
  const manager = WebDriverManager.getInstance();
  await manager.quitDriver();
  console.log('Tearing down Selenium tests...');
});

// Setup before each test
beforeEach(async () => {
  // Setup before each test
});

// Teardown after each test
afterEach(async () => {
  // Cleanup after each test
});
