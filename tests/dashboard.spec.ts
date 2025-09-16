// tests/dashboard.spec.js
const { test, expect } = require("../fixtures/auth.fixture");

test("access dashboard after login", async ({ loggedInPage }) => {
    // loggedInPage is already authenticated and on the dashboard
    await expect(loggedInPage).toHaveURL(/dashboard/);

    // Now you can test dashboard functionality
    await loggedInPage.goto(
        "https://dev-dashboard.n-compass.online/dashboard/"
    );
    await expect(loggedInPage.locator(".welcome-message")).toBeVisible();
});

test("view user profile", async ({ loggedInPage }) => {
    // Navigate to profile page
    await loggedInPage.goto("https://dev-dashboard.n-compass.online/profile/");
    await expect(loggedInPage.locator(".profile-info")).toContainText(
        "francisc@admin.com"
    );
});
