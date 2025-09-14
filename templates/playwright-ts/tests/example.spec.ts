import { test, expect } from '@your-org/ui-testing-playwright-preset';

test.describe('Example Tests', () => {
  test('should demonstrate basic functionality', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Example/);
  });

  test('should demonstrate accessibility testing', async ({ page }) => {
    await page.goto('/');
    await A11yUtils.quickCheck(page);
  });
});
