import { test, expect } from "@playwright/test";

test("login", async ({ page }) => {
    await page.goto("https://dev-dashboard.n-compass.online/login/");

    // Wait for a specific element to be visible (max 20 seconds timeout)
    await page.locator('input[type="email"]').fill("francisc@admin.com");

    await page.locator('input[type="password"]').fill("password");
    await page.locator('button[type="submit"]').click();

    await page.waitForTimeout(20000);
});
