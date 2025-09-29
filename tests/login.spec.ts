import { test, expect } from "@playwright/test";

test.use({
    viewport: {
        height: 768,
        width: 1366,
    },
});

test("test", async ({ page }) => {
    await page.goto(
        "https://feature-ntv-36-host-redirection.n-compass.online/login"
    );
    await page.getByRole("textbox", { name: "Email " }).click();
    await page
        .getByRole("textbox", { name: "Email " })
        .fill("francisc3@admin.com");
    await page.getByRole("textbox", { name: "Email " }).press("Tab");
    await page.getByRole("textbox", { name: "Password" }).fill("password");
    await page.getByRole("button", { name: "LOGIN" }).click();
    await page.getByRole("button", { name: "Close" }).click();
    await page.getByRole("link", { name: "Dealers" }).click();
});
