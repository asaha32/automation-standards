import { FullConfig } from '@playwright/test';

async function globalTeardown(config: FullConfig) {
  // Global teardown logic
  console.log('Tearing down Playwright tests...');
}

export default globalTeardown;
