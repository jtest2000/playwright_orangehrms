import { test, expect } from '@playwright/test';

test.describe('Shared Module', () => {
    test('Verify login page branding on OrangeHRM', async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        const brandingLogo = page.locator('.orangehrm-login-branding');
        await expect(page).toHaveTitle(/OrangeHRM/);
    });
});
