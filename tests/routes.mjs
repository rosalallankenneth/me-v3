import assert from "node:assert/strict";
import { chromium } from "playwright";
const url = process.env.HUD_URL ?? "http://127.0.0.1:3001/";
const production = process.env.HUD_PRODUCTION === "1";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(4000);
  await page.goto(url + "#work/workforce-operations-platform");
  await page.locator(".case").waitFor();
  assert.equal(
    await page.locator("h1").textContent(),
    "Workforce Platform Operations",
  );
  await page.locator(".back").click();
  await page.locator(".archive").waitFor();
  assert.equal(new URL(page.url()).hash, "#projects");
  await page.locator(".posters a").first().focus();
  for (const [key, index] of [
    ["ArrowRight", 1],
    ["ArrowDown", 4],
    ["ArrowLeft", 3],
    ["ArrowUp", 0],
    ["ArrowLeft", 2],
    ["ArrowDown", 5],
    ["ArrowUp", 2],
  ]) {
    await page.keyboard.press(key);
    assert.ok(
      await page
        .locator(".posters a")
        .nth(index)
        .evaluate((el) => document.activeElement === el),
    );
  }
  for (const id of [
    "metierpick",
    "red-tide",
    "cadence",
    "dental-benefits-intake",
    "reporting-interface",
    "workforce-operations-platform",
  ]) {
    const link = page.locator("[data-project='" + id + "']");
    await link.focus();
    await page.keyboard.press("Enter");
    await page.locator(".case").waitFor();
    const before = page.url();
    assert.equal(new URL(before).hash, "#projects/" + id);
    const publicTitle = {
      "red-tide": "Red Tide — Menstrual Cycle & Wellness Tracker",
      "dental-benefits-intake": "Dental Benefits Intake",
      "reporting-interface": "Reporting Interface",
    }[id];
    if (publicTitle) {
      assert.equal(await page.locator(".case h1").textContent(), publicTitle);
      await page.waitForFunction(
        (title) => document.title.startsWith(title + " | "),
        publicTitle,
      );
    }
    for (const tab of await page.locator(".choices button").all()) {
      await tab.click();
      assert.equal(page.url(), before);
      const text = await page.locator("main").innerText();
      assert.doesNotMatch(text, /Smart Works|Misamis University/);
      if (production)
        assert.doesNotMatch(
          text,
          /Sample content|Sample preview|Illustration|IndexedDB|mock session/i,
        );
      else if (["reporting-interface", "dental-benefits-intake"].includes(id))
        assert.match(text, /Sample content/i);
      if (id === "red-tide") {
        assert.doesNotMatch(text, /Sample content|Sample preview|Details pending review/i);
        const expected = {
          Overview: /Red Tide Together/,
          Responsibilities: /Sole author and developer/i,
          Technologies: /OpenAPI 3\.1/,
          Engineering: /Renewing consent after an edit/i,
        };
        assert.match(text, expected[await tab.getAttribute("value")]);
      }
    }
    await page.goBack();
    await page.locator(".archive").waitFor();
    assert.ok(await link.evaluate((e) => document.activeElement === e));
    await page.goForward();
    await page.locator(".case").waitFor();
    assert.equal(page.url(), before);
    await page.keyboard.press("Escape");
    await page.locator(".archive").waitFor();
  }
  await page.goto(url + "#projects/workout-journal");
  await page
    .getByRole("heading", { name: "Cadence — Personal Fitness Journal" })
    .waitFor();
  await page.goto(url + "#projects/red-tide");
  await page.reload();
  await page.locator(".case").waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".archive").waitFor();
  await page.locator(".menu-trigger").click();
  assert.deepEqual(
    await page
      .locator("nav a")
      .evaluateAll((links) => links.map((link) => link.hash)),
    [
      "#profile",
      "#projects",
      "#experience",
      "#education",
      "#skills",
      "#contact",
    ],
  );
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await page.locator(".contact-view").waitFor();
  const address = await page.locator(".address").textContent();
  assert.equal(
    await page.locator(".direct a").getAttribute("href"),
    "mailto:" + address,
  );
  await page.context().grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.locator(".direct button").click();
  await page.getByText("Email copied").waitFor();
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    address,
  );
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: undefined,
      configurable: true,
    }),
  );
  await page.locator(".direct button").click();
  await page.getByText(/selected address manually/).waitFor();
  assert.equal(await page.evaluate(() => getSelection().toString()), address);
  assert.deepEqual(errors, []);
  console.log(
    "Legacy and direct links, all project histories, draft boundaries, keyboard menu and Contact passed",
  );
} finally {
  await browser.close();
}
