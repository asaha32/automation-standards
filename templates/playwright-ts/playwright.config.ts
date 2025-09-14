import { defineConfig } from '@playwright/test';
import { config } from '@your-org/ui-testing-playwright-preset';

export default defineConfig({
  ...config,
  // Your custom configuration
});
