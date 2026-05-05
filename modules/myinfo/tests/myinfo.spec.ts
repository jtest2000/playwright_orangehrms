import { test, expect } from '@playwright/test';
import { AdminLoginPage } from '../../admin/pages/AdminLoginPage';

test.describe('My Info Module', () => {
    test('Navigate to OrangeHRM My Info and verify', async ({ page }) => {
        const loginPage = new AdminLoginPage(page);
        await loginPage.navigate();
        await loginPage.login('Admin', 'admin123');

        // Click on My Info module
        await page.locator('a[href*="viewMyDetails"]').click();
        
        // Verify we are on My Info page (Personal Details)
        await expect(page.locator('.orangehrm-edit-employee-content')).toBeVisible();
    });
});
