import { FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  // Global setup logic
  console.log('Setting up Playwright tests...');
}

export default globalSetup;
