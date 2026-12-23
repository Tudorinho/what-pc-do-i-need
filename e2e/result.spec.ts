import { expect, test } from "@playwright/test";

const game = (name: string, fps: number, res: string) => `./?use=games&game=${name}&fps=${fps}&res=${res}&extra=none`;

test("a goal out of reach is said before anything else", async ({ page }) => {
  await page.goto(game("cyberpunk", 240, "4K"));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("A PC for Cyberpunk 2077 at 60 fps, 4K");
  await expect(page.locator("h1 + p")).toContainText("We can’t back 240 fps at 4K");
});

test("the dearest part is open first, and picking another shows its reason and shop", async ({ page, context }) => {
  await page.goto(game("cyberpunk", 144, "1440p"));
  const band = page.getByRole("group", { name: "Where the money goes" });
  await expect(band.getByRole("button", { name: "Graphics card" })).toHaveAttribute("aria-expanded", "true");
  await band.getByRole("button", { name: "Processor" }).click();
  const details = page.locator("#open-part");
  await expect(details.getByRole("heading")).toHaveText("Ryzen 7 7800X3D");
  await expect(details).toBeInViewport();
  const shop = details.getByRole("link", { name: "See it on eMAG" });
  await expect(shop).toHaveAttribute("target", "_blank");
  await expect(shop).toHaveAttribute("href", /^https:\/\/www\.emag\.ro\//);
  expect(context.pages()).toHaveLength(1);
});

test("a measured claim shows its number, an estimate only its reasoning", async ({ page }) => {
  await page.goto(game("apex", 240, "1080p"));
  const claims = page.locator(".claim");
  await expect(claims.filter({ hasText: "Measured" })).toContainText("281 fps on average at 1080p");
  await expect(claims.filter({ hasText: "Estimate" })).toContainText("The test does not name its graphics card");
});

test("films make no claim about speed", async ({ page }) => {
  await page.goto("./?use=films&room=tv&extra=none");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("A PC for films, under the TV");
  await expect(page.getByText("Estimate")).toHaveCount(0);
  await expect(page.getByText("The total has no screen, Windows")).toBeVisible();
});

test("the parts and the link can be copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(game("minecraft", 60, "1080p"));
  await page.getByRole("button", { name: "Copy the parts list" }).click();
  await expect(page.getByRole("status").filter({ hasText: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Processor: Ryzen 5 8600G");
  await page.getByRole("button", { name: "Copy the link" }).click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());
});
