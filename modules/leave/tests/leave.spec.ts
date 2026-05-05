import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../../admin/pages/AdminLoginPage';

test.describe('Leave Module', () => {
    test('Navigate to OrangeHRM Leave and verify', async ({ page }) => {
        const loginPage = new AdminLoginPage(page);
        await loginPage.navigate();
        await loginPage.login('Admin', 'admin123');

        // Click on Leave module
        await page.locator('a[href*="viewLeaveModule"]').click();
        
        // Verify we are on Leave page
        await expect(page.locator('.oxd-topbar-header-breadcrumb')).toContainText('Leave');
    });
});
