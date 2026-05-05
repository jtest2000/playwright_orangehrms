import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../pages/AdminLoginPage';

test.describe('Admin Login Module', () => {
    test('Successful login as admin', async ({ page }) => {
        const loginPage = new AdminLoginPage(page);
        
        await loginPage.navigate();
        await loginPage.login('Admin', 'admin123');
        
        // Wait for dashboard or successful login indicator
        await page.waitForURL('**/dashboard/index');
        const dashboardHeading = page.locator('.oxd-topbar-header-breadcrumb');
        await expect(dashboardHeading).toContainText('Dashboard');
    });
});
