import { expect, test } from "@playwright/test";

const question = (text: string) => ({ name: text, level: 1 }) as const;

test("five answers lead to a PC", async ({ page }) => {
  await page.goto("./");
  for (const answer of ["Playing games", "Apex Legends", "240 fps", "1080p", "Just the price"]) {
    await page.getByRole("button", { name: new RegExp(`^${answer}`) }).click();
  }
  await expect(page).toHaveURL(/use=games&game=apex&fps=240&res=1080p&extra=none$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("A PC for Apex Legends at 240 fps, 1080p");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("the whole survey works from the keyboard, and each question takes the focus", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Films and browsing" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", question("Where will it live?"))).toBeFocused();
  await page.getByRole("button", { name: "Under the TV" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", question("What else do you care about?"))).toBeFocused();
  await expect(page.getByRole("button", { name: "A small PC" })).toHaveCount(0);
});

test("clicking twice answers one question", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Playing games" }).dblclick();
  await expect(page.getByRole("heading", question("Which game matters most to you?"))).toBeVisible();
  await page.waitForTimeout(800);
  await expect(page).toHaveURL(/\?use=games$/);
});

test("the browser's back button goes one question back", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Playing games" }).click();
  await page.getByRole("button", { name: "Fortnite" }).click();
  await expect(page.getByRole("heading", question("How smooth should it feel?"))).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", question("Which game matters most to you?"))).toBeVisible();
});

test("a link with an unknown game opens the survey at that question", async ({ page }) => {
  await page.goto("./?use=games&game=tetris&fps=240&res=4K&extra=none");
  await expect(page.getByRole("heading", question("Which game matters most to you?"))).toBeVisible();
  await expect(page).toHaveURL(/\?use=games$/);
});

test("changing what the PC is for leaves nothing of the old answers", async ({ page }) => {
  await page.goto("./?use=games&game=apex");
  await page.getByRole("link", { name: "Back" }).click();
  await page.getByRole("link", { name: "Back" }).click();
  await page.getByRole("button", { name: "Films and browsing" }).click();
  await expect(page).toHaveURL(/\?use=films$/);
});

test("nothing sticks out on a narrow phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const address of ["./", "./?use=games", "./?use=games&game=apex", "./?use=create"]) {
    await page.goto(address);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth), address).toBeLessThanOrEqual(360);
  }
});

test("with reduced motion the ball stands still and panels do not grow", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./?use=games&game=apex");
  const moving = await page
    .locator(".ball")
    .first()
    .evaluate((ball) => getComputedStyle(ball).animationName);
  expect(moving).toBe("none");
  await page.getByRole("button", { name: "144 fps" }).click();
  await expect(page.getByRole("heading", question("What screen will you use?"))).toBeVisible();
});

test("every answer can be read without scrolling on a laptop", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 700 });
  for (const address of ["./", "./?use=games", "./?use=games&game=apex", "./?use=create"]) {
    await page.goto(address);
    for (const button of await page.getByRole("group").getByRole("button").all()) {
      const words = await button.locator(".words").boundingBox();
      expect(words!.y + words!.height, address).toBeLessThanOrEqual(701);
    }
  }
});

test("going back while a panel grows never leaves the page covered", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("button", { name: "Playing games" }).click();
  await expect(page.getByRole("heading", question("Which game matters most to you?"))).toBeVisible();
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: "Fortnite" }).click();
  await page.waitForTimeout(100);
  await page.goBack();
  await page.waitForTimeout(900);
  await expect(page.getByRole("heading", question("What is this PC mostly for?"))).toBeVisible();
  await page.getByRole("button", { name: "Films and browsing" }).click({ timeout: 2000 });
  await expect(page.getByRole("heading", question("Where will it live?"))).toBeVisible();
});

test("with reduced motion a double click still answers one question", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.getByRole("button", { name: "Playing games" }).dblclick();
  await page.waitForTimeout(300);
  await expect(page).toHaveURL(/\?use=games$/);
});

test("game names are whole on a tablet", async ({ page }) => {
  for (const width of [768, 820, 900, 1024]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("./?use=games");
    const cut = await page.locator(".title").evaluateAll(
      (titles) =>
        titles.filter((title) => {
          const range = document.createRange();
          range.selectNodeContents(title);
          return range.getBoundingClientRect().right > title.closest("button")!.getBoundingClientRect().right;
        }).length,
    );
    expect(cut, `${width}px`).toBe(0);
  }
});

test("returning from a result puts the focus on the question", async ({ page }) => {
  await page.goto("./?use=films&room=tv&extra=none");
  await page.getByRole("link", { name: "Change the last answer" }).click();
  await expect(page.getByRole("heading", question("What else do you care about?"))).toBeFocused();
});
