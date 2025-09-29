// tests/dashboard.spec.js
const { test, expect } = require("@playwright/test");
// const { test, expect } = require("../fixtures/auth.fixture");

// test("access dashboard after login", async ({ loggedInPage }) => {
//     // loggedInPage is already authenticated and on the dashboard
//     await expect(loggedInPage).toHaveURL(/dashboard/);

//     // Now you can test dashboard functionality
//     await loggedInPage.goto(
//         "https://dev-dashboard.n-compass.online/dashboard/"
//     );
//     await expect(loggedInPage.locator(".welcome-message")).toBeVisible();
// });

// test("view user profile", async ({ loggedInPage }) => {
//     // Navigate to profile page
//     await loggedInPage.goto("https://dev-dashboard.n-compass.online/profile/");
//     await expect(loggedInPage.locator(".profile-info")).toContainText(
//         "francisc@admin.com"
//     );
// });

// test("view user profile", async ({ loggedInPage }) => {
//     // Navigate to profile page
//     await loggedInPage.goto("https://dev-dashboard.n-compass.online/profile/");
//     await expect(loggedInPage.locator(".profile-info")).toContainText(
//         "francisc@admin.com"
//     );
// });

test("delete drafts", async ({ page }) => {
    await page.goto(
        "https://feature-ntv-36-host-redirection.n-compass.online/login?returnUrl=%2Fadministrator%2Fhosts"
    );
    await page.getByRole("textbox", { name: "Email Address" }).click();
    await page
        .getByRole("textbox", { name: "Email Address" })
        .fill("francisc@admin.com");
    await page.getByRole("textbox", { name: "Email Address" }).press("Tab");
    await page.getByRole("textbox", { name: "Password" }).fill("password");
    await page.getByRole("button", { name: "LOGIN" }).click();
    await page.getByRole("button", { name: "Close" }).click();
    await page.getByRole("button", { name: "Add Host Place" }).click();
    const page1Promise = page.waitForEvent("popup");
    await page.getByRole("button", { name: "Continue" }).click();
    const page1 = await page1Promise;
    await page1.getByRole("button", { name: "My Drafts" }).click();

    const count = await page1.locator(".action-button").count();
    if (count > 0) {
        console.log("The element exists!");
        // You can now interact with it if you want:
        await page1
            .getByRole("button", { name: "Delete", exact: true })
            .click();
        // await elementLocator.first().click();
    } else {
        console.log("The element does not exist.");
    }
});
