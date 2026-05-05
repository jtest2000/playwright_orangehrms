import { test, expect } from '@playwright/test';

test.describe('Customer Module', () => {
    test('Basic customer scenario on OrangeHRM', async ({ page }) => {
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await expect(page).toHaveTitle(/OrangeHRM/);
    });
});
