import { test, expect } from "@playwright/test";

/**
 * Persist enquiry via public form, then review it in password-protected /admin.
 *
 * Against Vercel production/preview this hits /api/* + Blob.
 * Local Vite preview has no /api unless `vercel dev` is used — skip then.
 */
test.describe("Enquiry persistence and admin inbox", () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(
      testInfo.project.name !== "web",
      "Admin enquiry inbox lives on the DroneShiksha web app"
    );
  });

  test("should save a contact enquiry and show it under /admin", async ({
    page,
    baseURL,
  }) => {
    test.skip(
      !baseURL || /127\.0\.0\.1|localhost/.test(baseURL),
      "Requires deployed Vercel /api + Blob (not local Vite preview)"
    );

    const adminPassword = process.env.ADMIN_PASSWORD;
    test.skip(!adminPassword, "Set ADMIN_PASSWORD to run this e2e against deploy");

    const stamp = Date.now();
    const fullName = `E2E Enquiry ${stamp}`;
    const email = `e2e.enquiry.${stamp}@example.com`;

    await page.goto("/contact");
    await expect(
      page.getByRole("heading", { name: "Website enquiry form" })
    ).toBeVisible();

    await page.getByLabel("Full name *").fill(fullName);
    await page.getByLabel("Mobile number *").fill("9876543210");
    await page.getByLabel("Email address *").fill(email);
    await page.getByLabel("Company / institution *").fill("E2E Corp");
    await page.getByLabel("City *").fill("Pune");
    await page.getByLabel("State *").fill("Maharashtra");
    await page
      .getByLabel("Interested business vertical *")
      .selectOption("Other");
    await page
      .getByLabel("Description of requirements *")
      .fill("Please contact us about a training demo.");
    await page
      .getByText(
        "I consent to be contacted by DroneShiksha Technologies regarding this enquiry."
      )
      .click();

    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(
      page.getByText("Thank you — enquiry received")
    ).toBeVisible({ timeout: 15_000 });

    await page.goto("/admin/login");
    await expect(
      page.getByRole("heading", { name: "Admin sign in" })
    ).toBeVisible();
    await page.getByLabel("Password").fill(adminPassword!);
    await page.getByRole("button", { name: "Sign in", exact: true }).click();

    await page.waitForURL((url) => url.pathname === "/admin", {
      timeout: 15_000,
    });
    await expect(
      page.getByRole("heading", { name: "Enquiry inbox" })
    ).toBeVisible();
    await expect(page.getByText(fullName)).toBeVisible({ timeout: 15_000 });
    await page.getByRole("button", { name: fullName }).click();
    await expect(page.getByText(email)).toBeVisible();
    await expect(
      page.getByText("Please contact us about a training demo.")
    ).toBeVisible();
  });

  test("should send unauthenticated /admin visitors to login", async ({
    page,
  }) => {
    await page.goto("/admin");
    await page.waitForURL("**/admin/login**");
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(
      page.getByRole("heading", { name: "Admin sign in" })
    ).toBeVisible();
  });
});
