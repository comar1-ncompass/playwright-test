// tests/fixtures.ts
import { test as base, Page } from "@playwright/test";

const users = [
    { email: "testbot@admin.com", password: "password", role: "admin" },
    {
        email: "testbot@dealer-admin.com",
        password: "password",
        role: "dealer-admin",
    },
    { email: "testbot@dealer.com", password: "password", role: "dealer" },
];

// type UserRole = "admin";
type UserRole = "admin" | "dealer-admin" | "dealer";

// Define all fixtures in a single extend call
const test = base.extend<{
    userRole: UserRole;
    authPage: Page;
}>({
    userRole: ["admin", { option: true }],

    authPage: async ({ browser, userRole }, use) => {
        const user = users.find((u) => u.role === userRole);
        if (!user) {
            throw new Error(`User role '${userRole}' not found`);
        }

        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto("https://dev-dashboard.n-compass.online/login");
        await page.getByRole("textbox", { name: "Email " }).click();
        await page.getByRole("textbox", { name: "Email " }).fill(user.email);
        await page.getByRole("textbox", { name: "Email " }).press("Tab");
        await page
            .getByRole("textbox", { name: "Password" })
            .fill(user.password);
        await page.getByRole("button", { name: "LOGIN" }).click();
        await page.getByRole("button", { name: "Close" }).click();

        await context.storageState({ path: `storageState-${user.role}.json` });
        await use(page);
        await context.close();
    },
});

export default test;
export { users, type UserRole };

// SAMPLE USAGE
// import { expect } from "@playwright/test";
// import test, { users, type UserRole } from "../fixtures/auth.fixtures";

// test.use({
//     viewport: {
//         height: 1080,
//         width: 1920,
//     },
// });

// // Correct order: .use() comes BEFORE the test function
// users.forEach((user) => {
//     test.describe(`Tests for ${user.role}`, () => {
//         test.use({ userRole: user.role as UserRole }); // Only affects this describe block

//         test("Dashboard access", async ({ authPage }) => {
//             const sidebar = authPage.locator(".sidebar.sidebar-admin");
//             await expect(sidebar).toHaveCSS(
//                 "background-color",
//                 "rgb(28, 39, 49)"
//             );
//         });
//     });
// });
