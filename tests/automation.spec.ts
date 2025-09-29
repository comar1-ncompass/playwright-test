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
    await page.getByRole("textbox", { name: "Email Address" }).click();
    await page
        .getByRole("textbox", { name: "Email Address" })
        .fill("francisc2@admin.com");
    await page.getByRole("textbox", { name: "Email Address" }).press("Tab");
    await page.getByRole("textbox", { name: "Password" }).fill("password");
    await page.getByRole("button", { name: "LOGIN" }).click();
    await page.getByRole("button", { name: "Close" }).click();
    await page.getByRole("link", { name: "Hosts" }).click();
    await page.getByRole("button", { name: "Add Host Place" }).click();
    const page1Promise = page.waitForEvent("popup");
    await page.getByRole("button", { name: "Continue" }).click();
    const page1 = await page1Promise;
    await page1.getByRole("textbox", { name: "Select a dealer..." }).click();
    await page1
        .getByRole("textbox", { name: "Select a dealer..." })
        .fill("comar");
    await page1.getByText("ComarCorp").click();
    await page1
        .getByRole("textbox", { name: "Search Host Location (min 3" })
        .click();
    await page1
        .getByRole("textbox", { name: "Search Host Location (min 3" })
        .fill("kfc");
    await page1
        .getByRole("textbox", { name: "Search Host Location (min 3" })
        .press("Enter");
    await page1
        .locator("div")
        .filter({ hasText: /^KFC2636 Midway Rd, Carrollton, TX 75006•$/ })
        .locator("div")
        .first()
        .click();
    await page1
        .getByRole("button", { name: "Step 2: Create Host Place" })
        .click();
    await page1
        .getByRole("button", { name: "Select Number of Licenses*" })
        .click();
    await page1.getByText("License # 39").click();
    await page1.getByRole("button", { name: "Selected (1) Number of" }).click();
    await page1.getByRole("button", { name: "SUN" }).click();
    await page1.getByRole("button", { name: "SAT" }).click();
    await page1.getByRole("button", { name: "Next" }).click();
    await page1.getByRole("textbox", { name: "Screen Name*" }).click();
    await page1.getByRole("textbox", { name: "Screen Name*" }).fill("test");
    await page1
        .getByRole("textbox", { name: "Screen Name*" })
        .press("CapsLock");
    await page1
        .getByRole("textbox", { name: "Screen Name*" })
        .fill("TEST AUTOMATION SCREEN");
    await page1
        .getByRole("textbox", { name: "Screen Name*" })
        .press("ControlOrMeta+A");
    await page1
        .getByRole("textbox", { name: "Screen Name*" })
        .press("ControlOrMeta+C");
    await page1.getByRole("textbox", { name: "Screen Name*" }).press("Tab");
    await page1
        .getByRole("textbox", { name: "Description*" })
        .press("ControlOrMeta+V");
    await page1
        .getByRole("textbox", { name: "Description*" })
        .fill("TEST AUTOMATION SCREEN");
    await page1.getByRole("textbox", { name: "Description*" }).press("Tab");
    await page1
        .getByRole("textbox", { name: "Screen Type*" })
        .press("ArrowDown");
    await page1.getByRole("textbox", { name: "Screen Type*" }).press("Enter");
    await page1
        .getByRole("button", { name: "Step 2: Choose Template" })
        .click();
    await page1
        .getByRole("button", { name: "Select template: NCT Standard" })
        .getByLabel("Select zone Vertical")
        .click();
    await page1.getByRole("button", { name: "Next" }).click();
    await page1.getByRole("button", { name: "Select zone Main" }).click();
    await page1.getByRole("button", { name: "Create New Playlist" }).click();
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .click();
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .press("ControlOrMeta+V");
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .fill("TEST AUTOMATION PLAYLIST");
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .press("Tab");
    await page1.locator('[id="-textarea"]').press("ControlOrMeta+V");
    await page1.locator('[id="-textarea"]').fill("TEST AUTOMATION PLAYLIST");
    await page1.getByRole("button", { name: "Create Playlist" }).click();
    await page1.getByRole("button", { name: "+ Add Content" }).click();
    await page1
        .getByRole("img", { name: "0873f1a044d40c18c32b347af7d58edb.jpg" })
        .click();
    await page1.getByText("house.png 20s").click();
    await page1
        .getByRole("img", { name: "494596805_1002603415365991_23053.png" })
        .click();
    await page1.getByRole("button", { name: "Add 3 Item(s)" }).click();
    await page1.getByRole("button", { name: "Select zone Background" }).click();
    await page1.getByText("FLEX TAPE PLAYLIST").click();
    await page1.getByRole("button", { name: "Select zone Vertical" }).click();
    await page1.getByRole("textbox", { name: "Select a playlist..." }).click();
    await page1.getByRole("option", { name: "FLEX TAPE PLAYLIST" }).click();
    await page1.getByRole("button", { name: "Select zone Background" }).click();
    await page1.getByRole("button", { name: "Select zone Background" }).click();
    await page1
        .getByRole("button", { name: "Step 2: Choose Template" })
        .click();
    await page1
        .getByRole("button", { name: "Select template: Fullscreen" })
        .getByLabel("Select zone Main")
        .click();
    await page1.getByRole("button", { name: "Next" }).click();
    await page1.getByRole("button", { name: "Select zone Main" }).click();
    await page1.getByRole("textbox", { name: "Select a playlist..." }).click();
    await page1.getByRole("button", { name: "Create New Playlist" }).click();
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .click();
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .fill("TEST AUTOMATION PLAYLIST");
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .press("ControlOrMeta+A");
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .press("ControlOrMeta+C");
    await page1
        .getByRole("dialog", { name: "Create New Playlist" })
        .locator('[id="-input"]')
        .press("Tab");
    await page1.locator('[id="-textarea"]').press("ControlOrMeta+V");
    await page1.locator('[id="-textarea"]').fill("TEST AUTOMATION PLAYLIST");
    await page1.getByRole("button", { name: "Create Playlist" }).click();
    await page1.getByRole("button", { name: "+ Add Content" }).click();
    await page1
        .getByRole("img", { name: "0873f1a044d40c18c32b347af7d58edb.jpg" })
        .click();
    await page1.getByRole("img", { name: "house.png" }).click();
    await page1
        .getByRole("img", { name: "494596805_1002603415365991_23053.png" })
        .click();
    await page1.getByRole("button", { name: "Add 3 Item(s)" }).click();
    await page1.getByRole("button", { name: "Next" }).click();
    await page1
        .getByRole("button", { name: "Set host installation on 9/27/" })
        .click();
    await page1.getByRole("button", { name: "Select Licenses" }).click();
    await page1.getByText("License #").click();
    await page1.getByRole("button", { name: "Set", exact: true }).click();
    await page1.locator("button").filter({ hasText: "Next" }).click();
    await page1.locator("label span").first().click();
    await page1
        .getByRole("button", { name: "Submit Installation Request" })
        .click();
    await page1.getByRole("button", { name: "Done" }).click();
    await page1.goto(
        "https://dev-dashboard.n-compass.online/login?returnUrl=%2Fadministrator%2Fhosts%2Fb0d9dcac-444f-4bde-8a62-d02133b5490d%2FKFC%3Ftab%3D1"
    );
    await page1.getByRole("textbox", { name: "Email Address" }).click();
    await page1
        .getByRole("textbox", { name: "Email Address" })
        .fill("francisc@admin.com");
    await page1.getByRole("textbox", { name: "Email Address" }).press("Tab");
    await page1.getByRole("textbox", { name: "Password" }).fill("password");
    await page1.getByRole("button", { name: "LOGIN" }).click();
    await page1.getByRole("button", { name: "Close" }).click();
    await expect(page1.locator("h3")).toContainText("Kfc");
});
