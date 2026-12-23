import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const addresses = {
  "the first question": "./",
  "the games": "./?use=games",
  "the frame rates": "./?use=games&game=apex",
  "the last question": "./?use=create&work=photo",
  "a result": "./?use=games&game=cyberpunk&fps=240&res=4K&extra=looks",
  "recommended builds": "./builds/",
  "good to know": "./good-to-know/",
};

for (const [name, address] of Object.entries(addresses)) {
  test(`${name}: no accessibility problems, nothing sticking out, no other hosts`, async ({ page }) => {
    const hosts = new Set<string>();
    page.on("request", (request) => hosts.add(new URL(request.url()).host));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(address);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);

    await page.setViewportSize({ width: 1280, height: 800 });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.target).join(" | ")}`)).toEqual([]);
    expect([...hosts]).toEqual(["localhost:4191"]);
  });
}

test("a page opened by its own address is that page, with its own title", async ({ page }) => {
  const answer = await page.goto("./builds/");
  expect(answer!.status()).toBe(200);
  await expect(page).toHaveTitle("Recommended builds | What PC Do I Need?");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Eight PCs, side by side");
});

test("a recommended build opens as a full result", async ({ page }) => {
  await page.goto("./builds/");
  await page.getByRole("link", { name: /Films on the sofa/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("A PC for films, under the TV");
});

test("the menu starts the survey again", async ({ page }) => {
  await page.goto("./?use=games&game=apex");
  await page.getByRole("link", { name: "Find my PC" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("What is this PC mostly for?");
});
