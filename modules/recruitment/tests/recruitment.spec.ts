import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../../admin/pages/AdminLoginPage';

test.describe('Recruitment Module', () => {
    test('Navigate to OrangeHRM Recruitment and verify', async ({ page }) => {
        const loginPage = new AdminLoginPage(page);
        await loginPage.navigate();
        await loginPage.login('Admin', 'admin123');

        // Click on Recruitment module
        await page.locator('a[href*="viewRecruitmentModule"]').click();
        
        // Verify we are on Recruitment page
        await expect(page.locator('.oxd-topbar-header-breadcrumb')).toContainText('Recruitment');
    });
});
