import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../../admin/pages/AdminLoginPage';

test.describe('PIM Module', () => {
    test('Navigate to OrangeHRM PIM and verify', async ({ page }) => {
        const loginPage = new AdminLoginPage(page);
        await loginPage.navigate();
        await loginPage.login('Admin', 'admin123');

        // Click on PIM module
        await page.locator('a[href*="viewPimModule"]').click();
        
        // Verify we are on PIM page
        await expect(page.locator('.oxd-topbar-header-breadcrumb')).toContainText('PIM');
    });
});
