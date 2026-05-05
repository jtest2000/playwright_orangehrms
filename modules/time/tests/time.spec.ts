import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../../admin/pages/AdminLoginPage';

test.describe('Time Module', () => {
    test('Navigate to OrangeHRM Time and verify', async ({ page }) => {
        const loginPage = new AdminLoginPage(page);
        await loginPage.navigate();
        await loginPage.login('Admin', 'admin123');

        // Click on Time module
        await page.locator('a[href*="viewTimeModule"]').click();
        
        // Verify we are on Time page
        await expect(page.locator('.oxd-topbar-header-breadcrumb')).toContainText('Time');
    });
});
