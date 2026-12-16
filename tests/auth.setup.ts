import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate as standard_user', async ({ page }) => {
  await page.goto('/');
 await page.locator('[data-test="username"]').fill(process.env.SAUCE_USER!);
await page.locator('[data-test="password"]').fill(process.env.SAUCE_PASS!);
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/inventory\.html/);
  await page.context().storageState({ path: authFile });
});