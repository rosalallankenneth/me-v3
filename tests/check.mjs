import assert from "node:assert/strict";
import { chromium } from "playwright";
const url = process.env.HUD_URL ?? "http://127.0.0.1:3001/";
const galleries = {
  cadence: {
    title: "Cadence",
    demo: "https://emom-app.vercel.app/",
    images: ["overview", "log", "muscles", "activity"],
  },
  metierpick: {
    title: "Metierpick",
    demo: "https://rosalallankenneth.github.io/metierpick/",
    images: ["map", "assessment", "results", "program", "traits"],
  },
};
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
  "dental-benefits-intake",
  "reporting-interface",
  "cadence",
  "red-tide",
  "metierpick",
];
const headingCounts = {
  "workforce-operations-platform": {
    Overview: 0,
    Responsibilities: 4,
    Technologies: 12,
    Engineering: 8,
  },
  cadence: { Overview: 0, Responsibilities: 5, Technologies: 9, Engineering: 6 },
  "red-tide": { Overview: 0, Responsibilities: 5, Technologies: 12, Engineering: 8 },
  metierpick: { Overview: 1, Responsibilities: 4, Technologies: 8, Engineering: 5 },
};
const captions = [
  "2024–Present",
  "2023–2024",
  "2022–2023",
  "2026",
  "2026–Present",
  "2022 · Capstone",
];
const pick = (id) => page.locator('[data-project="' + id + '"]');
const page = await browser.newPage({ reducedMotion: "reduce" });
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});
page.setDefaultTimeout(4500);
const button = (name) => page.getByRole("button", { name, exact: true });
const menu = page.locator("#destinations");
const menuSweep = () =>
  menu.locator(".menu-panel").evaluate((panel) =>
    panel.getAnimations().some(
      (animation) => animation.transitionProperty === "clip-path",
    ),
  );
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
      const reader = node.closest(".case[data-extended] .readout");
      if (reader) {
        const clip = reader.getBoundingClientRect();
        const bottom = Math.min(clip.bottom, rect.bottom);
        rect.y = Math.max(clip.top, rect.top);
        rect.height = Math.max(0, bottom - rect.top);
      }
      if (
        (rect.height && (rect.top < -1 || rect.bottom > innerHeight + 1)) ||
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
    assert.equal(await menuSweep(), false);
    await page.keyboard.press("Escape");
    assert.equal(await menu.isVisible(), false);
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
    const capstone = page.getByRole("link", { name: /Open project/i });
    assert.equal(await capstone.count(), 0);
    await page.locator(".degree button").click();
    await inspect("capstone");
    assert.equal(await page.locator(".degree h1").textContent(), "Metierpick");
    assert.equal(
      await page.locator(".academic-copy small").textContent(),
      "Project lead and sole developer",
    );
    assert.equal(
      await capstone.getAttribute("href"),
      "https://rosalallankenneth.github.io/metierpick/",
    );
    assert.equal(await capstone.getAttribute("target"), "_blank");
    await page.keyboard.press("Tab");
    const screenshots = button("Screenshots");
    assert.ok(await screenshots.evaluate((e) => e === document.activeElement));
    await page.keyboard.press("Enter");
    const preview = page.getByRole("dialog", { name: "Metierpick screenshots" });
    const layout = width > height ? "desktop" : "mobile";
    const galleryPath = new URL("projects/metierpick/", url).pathname;
    const photo = preview.locator("img");
    await photo.evaluate((img) => img.decode());
    assert.equal(
      await photo.getAttribute("src"),
      galleryPath + layout + "-map.jpg",
    );
    await inspect("capstone gallery");
    await page.keyboard.press("ArrowRight");
    assert.equal(
      await photo.getAttribute("src"),
      galleryPath + layout + "-assessment.jpg",
    );
    await page.keyboard.press("Escape");
    assert.ok(await screenshots.evaluate((e) => e === document.activeElement));
    await page.keyboard.press("Tab");
    assert.ok(
      await capstone.evaluate((link) => link === document.activeElement),
    );
    await button("Back to degree").click();
    assert.equal(await screenshots.count(), 0);
    assert.equal(await capstone.count(), 0);
    await page.goBack();
    await page.locator(".credential:last-child:focus").waitFor();
    await page.locator(".profile-actions .secondary").click();
    await page.locator(".contact-view").waitFor();
    await inspect("contact");
    await button("Email me").click();
    const form = page.getByRole("dialog", { name: "Email Allan" });
    await inspect("email form");
    assert.equal(await form.locator("input[name=name]:focus").count(), 1);
    const fits = await form.evaluate((panel) => {
      const fields = panel.querySelectorAll("input:not([hidden]), textarea");
      const bounds = panel.getBoundingClientRect();
      return Array.from(fields).every((field) => {
        const box = field.getBoundingClientRect();
        return box.height >= 44 && box.left >= bounds.left &&
          box.right <= bounds.right && box.bottom <= bounds.bottom;
      });
    });
    assert.ok(fits, "Contact inputs fit the dialog at " + width + "x" + height);
    await page.keyboard.press("Escape");
    assert.ok(await button("Email me").evaluate((e) => e === document.activeElement));
    await page.goBack();
    await page.locator(".profile-actions .secondary:focus").waitFor();
    await page.locator(".profile-actions .primary").click();
    await page.locator(".archive").waitFor();
    const positions = await page
      .locator(".posters a")
      .evaluateAll((nodes) => nodes.map((n) => n.offsetTop));
    assert.equal(positions.length, 6);
    assert.deepEqual(
      await page.locator(".posters small").allTextContents(),
      captions,
    );
    assert.ok(
      await page
        .locator(".posters small")
        .evaluateAll((labels) =>
          labels.every(
            (el) =>
              el.clientHeight <=
              parseFloat(getComputedStyle(el).lineHeight) + 1,
          ),
        ),
    );
    assert.deepEqual(positions, [
      positions[0],
      positions[0],
      positions[0],
      positions[3],
      positions[3],
      positions[3],
    ]);
    assert.ok(positions[0] < positions[3]);
    await inspect("archive");
    for (const id of ids) {
      await pick(id).click();
      await page.locator(".case").waitFor();
      assert.equal(
        await page.locator(".case .annotation span").last().textContent(),
        captions[ids.indexOf(id)],
      );
      assert.equal(
        await page
          .locator(".case .choices button[aria-pressed=true]")
          .innerText(),
        "Overview",
      );
      const tabs = page.locator(".case .choices button");
      const targets = await tabs.evaluateAll((buttons) =>
        buttons.map((button) => {
          const { top, width, height } = button.getBoundingClientRect();
          return { top, width, height };
        }),
      );
      assert.equal(targets.length, 4);
      assert.ok(
        targets.every(
          ({ top, width, height }) =>
            top === targets[0].top && width >= 44 && height >= 44,
        ),
      );
      for (const tab of await tabs.all()) {
        await tab.evaluate((e) => e.click());
        const topic = await tab.getAttribute("value");
        await inspect(id + " " + topic);
        assert.ok(await page.locator(".details").innerText());
        if (topic === "Technologies") {
          const first = page.locator(".technologies li").first();
          if (await first.count()) {
            const inset = await first.evaluate((item) => {
              const panel = item.closest(".details");
              const reader = item.closest(".readout");
              return (
                item.getBoundingClientRect().top -
                panel.getBoundingClientRect().top -
                parseFloat(getComputedStyle(panel).paddingTop) -
                parseFloat(getComputedStyle(reader).paddingTop)
              );
            });
            assert.ok(Math.abs(inset) <= 1);
          }
        }
        if (headingCounts[id]) {
          assert.equal(await page.locator(".case-heading .optics").count(), 1);
          const reader = page.getByRole("region", { name: topic, exact: true });
          assert.equal(
            await reader.locator("h2").count(),
            headingCounts[id][topic],
          );
          const before = page.url();
          const bounds = await reader.evaluate((element) => {
            const { top, bottom } = element.getBoundingClientRect();
            const start = element.scrollTop;
            element.scrollTop = element.scrollHeight;
            const last = element.querySelector(
              ".project-copy > :last-child,ul",
            );
            return {
              start,
              top,
              bottom,
              end: element.scrollTop,
              widthOverflow: element.scrollWidth - element.clientWidth,
              remaining: last.getBoundingClientRect().bottom - bottom,
            };
          });
          assert.equal(bounds.start, 0);
          assert.ok(bounds.top >= 0 && bounds.bottom <= height);
          assert.ok(bounds.widthOverflow <= 1 && bounds.remaining <= 1);
          if (id === "workforce-operations-platform" && topic === "Engineering")
            assert.ok(bounds.end > 0);
          await inspect(id + " " + topic + " end");
          assert.equal(page.url(), before);
        }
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
      } else if (galleries[id]) {
        const { title, demo, images } = galleries[id];
        const path = new URL("projects/" + id + "/", url).pathname;
        const app = page.getByRole("link", { name: "Open app" });
        assert.equal(await app.getAttribute("href"), demo);
        assert.equal(await app.getAttribute("target"), "_blank");
        assert.equal(await page.locator(".case .sample").count(), 0);
        const trigger = button("Screenshots");
        await trigger.click();
        const gallery = page.getByRole("dialog", {
          name: title + " screenshots",
        });
        const image = gallery.locator("img");
        const device = width > height ? "desktop" : "mobile";
        assert.equal(
          await image.getAttribute("src"),
          path + device + "-" + images[0] + ".jpg",
        );
        await image.evaluate((e) => e.decode());
        await inspect(title + " gallery");
        if (width === 390 || width === 1440) {
          for (const mode of ["Desktop", "Mobile"]) {
            await button(mode).click();
            for (const name of images) {
              const src = path + mode.toLowerCase() + "-" + name + ".jpg";
              await gallery
                .locator('img[src="' + src + '"]')
                .evaluate((e) => e.decode());
              assert.equal(
                await gallery.locator("a").getAttribute("href"),
                src,
              );
              await inspect(title + " " + mode + " " + name);
              await page.keyboard.press("ArrowRight");
            }
          }
          await button("Previous screenshot").click();
          assert.equal(
            await image.getAttribute("src"),
            path + "mobile-" + images.at(-1) + ".jpg",
          );
          await button("Next screenshot").click();
          assert.equal(
            await image.getAttribute("src"),
            path + "mobile-" + images[0] + ".jpg",
          );
        }
        await page.keyboard.press("Escape");
        assert.ok(await trigger.evaluate((e) => e === document.activeElement));
      } else {
        assert.equal(await page.locator(".case a").count(), 0);
        assert.match(
          await page.locator(".media-controls").innerText(),
          /Demo pending/,
        );
        assert.equal(await page.locator(".media-controls button").count(), 0);
      }
      if (production && !galleries[id])
        assert.equal(
          await page.locator(".case .sample,.media-controls dialog").count(),
          0,
        );
      if (id === "dental-benefits-intake") await page.keyboard.press("Escape");
      else if (id === "reporting-interface") await page.goBack();
      else await page.locator(".back").click();
      await page.locator(".archive").waitFor();
      assert.ok(
        await pick(id).evaluate((e) => document.activeElement === e),
        "focus " + id,
      );
    }
    await section("skills");
    const tabs = page.locator(".disciplines");
    const initialTop = (await tabs.boundingBox()).y;
    for (const control of await page.locator(".disciplines button").all()) {
      await control.click();
      await inspect(await control.textContent());
      assert.ok(Math.abs((await tabs.boundingBox()).y - initialTop) < 1);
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
  const trigger = page.locator(".menu-trigger");
  await button("Pause motion").waitFor();
  await trigger.click();
  assert.ok(await menuSweep());
  assert.equal(
    await page.locator("#destinations a[aria-current]:focus").count(),
    1,
  );
  await menu.evaluate((dialog) =>
    Promise.all(dialog.getAnimations({ subtree: true }).map((a) => a.finished)),
  );
  await page.keyboard.press("Escape");
  assert.equal(await menu.evaluate((d) => d.open), false);
  assert.ok(await menuSweep(), "Menu retracts after Escape");
  assert.equal(await menu.evaluate((d) => getComputedStyle(d).pointerEvents), "none");
  // Reopening during the exit must cancel it and keep the menu usable.
  await trigger.click();
  await button("Close menu").click();
  await page.locator(".menu-trigger:focus").waitFor();
  await menu.waitFor({ state: "hidden" });
  await trigger.click();
  await page.mouse.click(12, 12);
  await menu.waitFor({ state: "hidden" });
  await page.locator(".menu-trigger:focus").waitFor();
  await button("Pause motion").click();
  await trigger.click();
  assert.equal(await menuSweep(), false);
  await page.keyboard.press("Escape");
  assert.equal(await menu.isVisible(), false);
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
  await button("AI").click();
  assert.equal(
    await page.locator(".tools h2").textContent(),
    "AI-assisted development",
  );
  assert.match(await page.locator(".tools").innerText(), /Claude[\s\S]*Codex/);
  await button("Learning").click();
  assert.equal(
    await page.locator(".tools h2").textContent(),
    "Continuously improving",
  );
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
