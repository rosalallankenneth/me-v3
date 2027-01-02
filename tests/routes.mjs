import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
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
  const resume = page.getByRole("link", { name: /Download résumé PDF/i });
  const filename = "Allan-Kenneth-Rosal-Resume.pdf";
  const expected = new URL("resume/" + filename, url);
  assert.equal(await resume.getAttribute("href"), expected.pathname);
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    resume.click(),
  ]);
  assert.equal(download.suggestedFilename(), filename);
  assert.deepEqual(
    await readFile(await download.path()),
    await readFile("public/resume/" + filename),
  );
  assert.equal(new URL(page.url()).hash, "#contact");
  const address = await page.locator(".address").textContent();
  const copy = page.getByRole("button", { name: "Copy email" });
  const compose = page.getByRole("button", { name: "Email me" });
  const panel = page.getByRole("dialog", { name: "Email Allan" });
  const requests = [];
  let release;
  const waiting = new Promise((resolve) => { release = resolve; });
  await page.route("https://formspree.io/**", async (route) => {
    requests.push(route.request());
    if (requests.length === 1) {
      await waiting;
      await route.fulfill({ status: 429, json: { errors: [{}] } });
    } else if (requests.length === 2) {
      await route.abort();
    } else {
      await route.fulfill({ json: { ok: true } });
    }
  });
  await compose.click();
  assert.equal(
    await panel.locator("a").getAttribute("href"),
    "mailto:" + address,
  );
  const send = panel.getByRole("button", { name: "Send message" });
  const message = panel.getByLabel("Message", { exact: true });
  await send.click();
  assert.equal(await panel.locator("input:invalid, textarea:invalid").count(), 4);
  await panel.getByLabel("Your name").fill("Sam Doe");
  await panel.getByLabel("Your email").fill("invalid");
  await panel.getByLabel("Subject").fill("Test subject");
  await message.fill("   ");
  await send.click();
  assert.equal(await panel.locator("input:invalid, textarea:invalid").count(), 2);
  assert.equal(requests.length, 0);
  await panel.getByLabel("Your email").fill("sam@example.com");
  await message.fill("Test draft");
  await page.keyboard.press("ArrowLeft");
  assert.equal(new URL(page.url()).hash, "#contact");
  await page.keyboard.press("Escape");
  await compose.click();
  assert.equal(await message.inputValue(), "Test draft");
  await send.click();
  await panel.getByText("Sending…").waitFor();
  assert.ok(await panel.locator("[type=submit]").isDisabled());
  release();
  await panel.getByText(/Too many requests/).waitFor();
  await send.click();
  await panel.getByText(/confirm delivery/).waitFor();
  assert.equal(await message.inputValue(), "Test draft");
  await send.click();
  await panel.getByText("Message sent").waitFor();
  assert.equal(requests.length, 3);
  const request = requests[2];
  assert.equal(request.url(), "https://formspree.io/f/mgaybapo");
  assert.equal(request.method(), "POST");
  assert.equal(request.headers().accept, "application/json");
  const body = await new Response(request.postDataBuffer(), {
    headers: { "Content-Type": request.headers()["content-type"] },
  }).formData();
  assert.deepEqual(Object.fromEntries(body), {
    _gotcha: "", name: "Sam Doe", email: "sam@example.com",
    subject: "Test subject", message: "Test draft",
  });
  await panel.getByRole("button", { name: "Close email form" }).click();
  await compose.click();
  assert.equal(await message.inputValue(), "");
  await page.keyboard.press("Escape");
  await page.context().grantPermissions(["clipboard-write", "clipboard-read"]);
  const width = (await copy.boundingBox()).width;
  await copy.click();
  await page.getByText("Email copied").waitFor();
  assert.equal(await copy.innerText(), "COPIED");
  assert.equal((await copy.boundingBox()).width, width);
  await page.locator(".copy-address[data-copied]").waitFor({ state: "detached" });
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
  await copy.click();
  await page.getByText(/selected address manually/).waitFor();
  assert.equal(await page.evaluate(() => getSelection().toString()), address);
  assert.deepEqual(errors, []);
  console.log(
    "Legacy and direct links, all project histories, draft boundaries, keyboard menu and Contact passed",
  );
} finally {
  await browser.close();
}
