import { expect } from "@playwright/test";
import test, { users, type UserRole } from "../fixtures/auth.fixtures";

test.use({
    viewport: {
        height: 1080,
        width: 1920,
    },
});

// Correct order: .use() comes BEFORE the test function
users.forEach((user) => {
    test.describe(`Tests for ${user.role}`, () => {
        test.use({ userRole: user.role as UserRole }); // Only affects this describe block

        test("Dashboard access", async ({ authPage }) => {
            const sidebar = authPage.locator(".sidebar.sidebar-admin");
            await expect(sidebar).toHaveCSS(
                "background-color",
                "rgb(28, 39, 49)"
            );
        });
    });
});
