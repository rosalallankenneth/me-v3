import assert from "node:assert/strict";
import { chromium } from "playwright";
const url = process.env.HUD_URL ?? "http://127.0.0.1:3001/";
const sizes = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [568, 320],
  [667, 375],
  [844, 390],
  [932, 430],
  [820, 1180],
  [1024, 600],
  [800, 650],
  [360, 740],
  [412, 715],
  [1536, 864],
];
const browser = await chromium.launch({ args: ["--disable-webgl"] });
const errors = [];
const production = process.env.HUD_PRODUCTION === "1";
const ids = [
  "workforce-operations-platform",
  "dental-eligibility-forms",
  "reports-dashboard",
  "workout-journal",
  "red-tide",
];
const pick = (id) => page.locator('[data-project="' + id + '"]');
const page = await browser.newPage({ reducedMotion: "reduce" });
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.setDefaultTimeout(4500);
const button = (name) => page.getByRole("button", { name, exact: true });
async function section(name) {
  await page.locator(".menu-trigger").click();
  await page.locator("nav a[href='#" + name + "']").click();
  await page.locator("section." + name).waitFor();
}
async function inspect(state) {
  const failures = await page.evaluate(() => {
    const issues = [];
    const root = document.documentElement;
    if (
      root.scrollHeight > innerHeight + 1 ||
      root.scrollWidth > innerWidth + 1 ||
      scrollX ||
      scrollY
    )
      issues.push("document scroll");
    const scope =
      document.querySelector("dialog[open]") || document.querySelector(".hud");
    if (
      scope.scrollHeight > scope.clientHeight + 2 ||
      scope.scrollWidth > scope.clientWidth + 2
    )
      issues.push("shell overflow");
    const nodes = Array.from(
      scope.querySelectorAll(
        "button,a,h1,h2,p,li,strong,.credential span,.place,.annotation,.brand,.sample small,.media-controls>span,.academic-copy small",
      ),
    );
    const rects = [];
    for (const node of nodes) {
      // Compare rendered text, excluding the unused width of centered headings.
      const range = document.createRange();
      range.selectNodeContents(node);
      if (node.classList.contains("sr-only")) continue;
      const rect = node.getBoundingClientRect();
      const text = range.getBoundingClientRect();
      if (!node.matches("button,a,.brand,.place")) {
        rect.x = text.x;
        rect.width = text.width;
      }
      if (rect.width === 0 || rect.height === 0) continue;
      const label =
        node.textContent.trim().slice(0, 26) ||
        node.ariaLabel ||
        node.className;
      if (
        rect.top < -1 ||
        rect.bottom > innerHeight + 1 ||
        rect.left < -1 ||
        rect.right > innerWidth + 1
      )
        issues.push(label + " outside");
      if (node.scrollWidth > node.clientWidth + 2 && node.clientWidth)
        issues.push(label + " text overflow");
      for (const [other, box, otherLabel] of rects) {
        if (other.contains(node) || node.contains(other)) continue;
        const x =
          Math.min(box.right, rect.right) - Math.max(box.left, rect.left);
        const y =
          Math.min(box.bottom, rect.bottom) - Math.max(box.top, rect.top);
        if (x > 2 && y > 2) issues.push(label + " crosses " + otherLabel);
      }
      rects.push([node, rect, label]);
    }
    return issues;
  });
  if (failures.length) errors.push([page.viewportSize(), state, failures]);
}
try {
  await page.goto(url + "#work");
  await page.locator(".archive").waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  console.log("Direct Work URL, reduced motion and WebGL disabled");
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await section("profile");
    await inspect("profile");
    await page.locator(".menu-trigger").click();
    await inspect("menu");
    await page.keyboard.press("Escape");
    assert.equal(
      await page.locator(".profile dialog, .credential em").count(),
      0,
    );
    await page.locator(".credential").first().click();
    await page.locator(".timeline").waitFor();
    for (const date of (
      await page.locator(".timeline button").all()
    ).reverse()) {
      await date.click();
      for (const item of await page.locator(".career .choices button").all()) {
        await item.click();
        await inspect("career " + (await item.textContent()));
      }
    }
    assert.match(await page.locator(".account").innerText(), /3,000/);
    await section("profile");
    assert.ok(await page.locator(".credential:first-child:focus").count());
    await page.locator(".credential").last().click();
    await page.locator(".degree").waitFor();
    await inspect("degree");
    await page.locator(".degree button").click();
    await inspect("capstone");
    await page.locator(".degree button").click();
    await page.goBack();
    await page.locator(".credential:last-child:focus").waitFor();
    await page.locator(".profile-actions .secondary").click();
    await page.locator(".contact-view").waitFor();
    await inspect("contact");
    await page.goBack();
    await page.locator(".profile-actions .secondary:focus").waitFor();
    await page.locator(".profile-actions .primary").click();
    await page.locator(".archive").waitFor();
    const positions = await page
      .locator(".posters a")
      .evaluateAll((nodes) => nodes.map((n) => n.offsetTop));
    assert.equal(positions.length, 5);
    assert.deepEqual(positions, [
      positions[0],
      positions[0],
      positions[0],
      positions[3],
      positions[3],
    ]);
    assert.ok(positions[0] < positions[3]);
    await inspect("archive");
    for (const id of ids) {
      await pick(id).click();
      await page.locator(".case").waitFor();
      assert.equal(
        await page.locator(".case button[aria-pressed=true]").innerText(),
        "Overview",
      );
      for (const tab of await page.locator(".case .choices button").all()) {
        await tab.evaluate((e) => e.click());
        await inspect(id + " " + (await tab.textContent()));
        assert.ok(await page.locator(".details").innerText());
      }
      if (ids.indexOf(id) < 3) {
        assert.equal(
          await page.locator(".case :is(a,img,.media-controls,dialog)").count(),
          0,
        );
        assert.match(
          await page.locator(".case .annotation").innerText(),
          /confidential/i,
        );
      } else {
        assert.equal(await page.locator(".case a").count(), 0);
        assert.match(
          await page.locator(".media-controls").innerText(),
          /Demo pending/,
        );
        if (!production) {
          await button("Sample preview").click();
          await inspect("preview " + id);
          await page.keyboard.press("Escape");
          await page.locator(".case").waitFor();
          assert.equal(await page.locator("dialog[open]").count(), 0);
        }
      }
      if (production)
        assert.equal(
          await page.locator(".case .sample,.media-controls dialog").count(),
          0,
        );
      if (id === "dental-eligibility-forms")
        await page.keyboard.press("Escape");
      else if (id === "reports-dashboard") await page.goBack();
      else await page.locator(".back").click();
      await page.locator(".archive").waitFor();
      assert.ok(
        await pick(id).evaluate((e) => document.activeElement === e),
        "focus " + id,
      );
    }
    await section("skills");
    for (const control of await page.locator(".disciplines button").all()) {
      await control.click();
      await inspect(await control.textContent());
      assert.ok((await page.locator(".tools li").count()) >= 2);
    }
    console.log(width + "x" + height + " checked");
  }
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goBack();
  await page.locator(".archive").waitFor();
  await page.goForward();
  await page.locator(".map").waitFor();
  await page.keyboard.press("ArrowRight");
  await page.locator(".contact-view").waitFor();
  await page.keyboard.press("ArrowLeft");
  await page.locator(".skills").waitFor();
  await page.locator(".menu-trigger").click();
  await page.locator("nav a").first().focus();
  await page.keyboard.press("Enter");
  await page.locator(".profile").waitFor();
  await page.locator(".profile-actions .primary").focus();
  await page.keyboard.press("Enter");
  await page.locator(".archive").waitFor();
  await page.goBack();
  await page.locator(".profile-actions .primary:focus-visible").waitFor();
  await page.mouse.wheel(0, 700);
  assert.equal(await page.evaluate(() => window.scrollY), 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await button("Pause motion").click();
  await page.waitForTimeout(500);
  assert.equal(
    await page.evaluate(() =>
      document.getAnimations().some((a) => a.playState === "running"),
    ),
    false,
  );
  await section("projects");
  await pick(ids[0]).click();
  await button("Responsibilities").click();
  await button("Resume motion").click();
  await page.goBack();
  await page.locator(".archive").waitFor();
  await page.goForward();
  await page.locator(".case").waitFor();
  await page.keyboard.press("Escape");
  await page.locator(".archive").waitFor();
  await page.locator(".menu-trigger").focus();
  for (let i = 0; i < 15; i++) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(34);
  }
  await page.locator(".skills").waitFor();
  await page.waitForTimeout(850);
  assert.equal(await page.locator(".projection").count(), 1);
  assert.equal(
    await page
      .locator(".projection")
      .evaluate((e) => getComputedStyle(e).opacity),
    "1",
  );
  assert.equal(
    await page.locator("[aria-current]").getAttribute("href"),
    "#skills",
  );
  assert.equal(await page.locator(".tools li").count(), 5);
  await button("Learning").click();
  assert.match(await page.locator(".tools").innerText(), /Currently learning/);
  console.log(
    "History, keyboard, dialog, motion toggle and rapid navigation checked",
  );
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  await mobile.goto(url);
  await mobile.locator(".profile-actions .primary").tap();
  await mobile.locator(".posters a").last().tap();
  await mobile.locator(".back").tap();
  await mobile.locator(".posters a:focus").waitFor();
  await mobile.locator(".menu-trigger").tap();
  await mobile.locator("nav a[href='#skills']").tap();
  await mobile.getByRole("button", { name: "Data", exact: true }).tap();
  assert.match(await mobile.locator(".tools").innerText(), /PostgreSQL/);
  await mobile.emulateMedia({ reducedMotion: "reduce" });
  await mobile.setViewportSize({ width: 240, height: 320 });
  assert.equal(
    await mobile.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
    true,
  );
  assert.equal(
    await mobile.evaluate(
      () => document.documentElement.scrollHeight > innerHeight,
    ),
    true,
  );
  console.log("Touch and extreme zoom reflow checked");
  if (errors.length) {
    console.error(JSON.stringify(errors, null, 1));
    process.exitCode = 1;
  } else console.log("All checks passed, no page or console errors.");
} finally {
  await browser.close();
}
