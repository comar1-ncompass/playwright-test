// fixtures/auth.fixture.js
const { test: baseTest, expect } = require("@playwright/test");

// Extend the base test with a login fixture
exports.test = baseTest.extend({
    // Create a fixture that returns a logged-in page
    loggedInPage: async ({ page }, use) => {
        // Setup: Perform login
        await page.goto("https://dev-dashboard.n-compass.online/login/");

        // Wait for email input to be visible with a 20s timeout
        const emailInput = page.locator('input[type="email"]');
        await emailInput.waitFor({ state: "visible", timeout: 20000 });

        // Fill credentials
        await emailInput.fill("francisc@admin.com");
        await page.locator('input[type="password"]').fill("password");
        await page.locator('button[type="submit"]').click();

        // Wait for navigation to complete (better than waitForTimeout)
        await expect(page).toHaveURL(/dashboard|home|app/, { timeout: 20000 });

        // Optional: Wait for a specific element that indicates successful login
        await page
            .locator(".dashboard-header, .user-menu")
            .waitFor({ state: "visible", timeout: 20000 });

        // Pass the logged-in page to the test
        await use(page);

        // Teardown: Logout (optional)
        // await page.click('#logout');
        // await expect(page).toHaveURL(/login/);
    },
});

exports.expect = expect;
