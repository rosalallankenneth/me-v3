import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const url = process.env.HUD_URL ?? "http://127.0.0.1:3001/";
const dir = "qa-temp/portfolio/";
await mkdir(dir, { recursive: true });
const browser = await chromium.launch();
async function menu(page, name) {
  await page.locator(".menu-trigger").click();
  await page.locator('nav a[href="#' + name + '"]').click();
}
async function stills(mobile) {
  const viewport = mobile
    ? { width: 390, height: 844 }
    : { width: 1440, height: 900 };
  const page = await browser.newPage({
    viewport,
    hasTouch: mobile,
    isMobile: mobile,
    deviceScaleFactor: mobile ? 2 : 1,
  });
  const shot = async (name) => {
    await page.mouse.move(viewport.width * 0.5, viewport.height * 0.73);
    await page.waitForTimeout(930);
    await page.screenshot({
      path: dir + (mobile ? "mobile-" : "desktop-") + name + ".png",
    });
  };
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  await shot("profile");
  await page.locator(".menu-trigger").click();
  await shot("menu");
  await page.keyboard.press("Escape");
  await page.locator(".credential").first().click();
  await shot("experience");
  await page.locator(".timeline button").first().click();
  await page.locator(".career .choices button").last().click();
  await shot("internship");
  await menu(page, "education");
  await shot("education");
  await page.locator(".academic-copy button").click();
  await shot("capstone");
  await menu(page, "projects");
  await shot("archive");
  for (const id of [
    "workforce-operations-platform",
    "dental-benefits-intake",
    "reporting-interface",
    "cadence",
    "red-tide",
    "metierpick",
  ]) {
    await page.locator('[data-project="' + id + '"]').click();
    await shot(id);
    if (await page.locator(".media-controls>button").count()) {
      await page.locator(".media-controls>button").click();
      await shot(id + "-preview");
      await page.keyboard.press("Escape");
    }
    await page.locator(".back").click();
  }
  await menu(page, "skills");
  await shot("skills");
  await menu(page, "contact");
  await shot("contact");
  await page.close();
}
async function record() {
  const size = { width: 1280, height: 720 };
  const context = await browser.newContext({
    viewport: size,
    recordVideo: { dir: "qa-temp", size },
  });
  const page = await context.newPage();
  const video = page.video();
  async function click(item, delay = 1050) {
    const el = typeof item === "string" ? page.locator(item) : item;
    await el.hover();
    await page.waitForTimeout(215);
    await el.click();
    await page.waitForTimeout(delay);
  }
  await page.goto(url);
  await page.waitForTimeout(1800);
  await click(".credential:first-child");
  await click(".timeline button:first-of-type");
  await click(".career .choices button:last-child", 800);
  await page.goBack();
  await page.waitForTimeout(980);
  await click(".credential:last-child");
  await click(".academic-copy button");
  await click(".academic-copy button", 850);
  await click(".menu-trigger", 850);
  await click("nav a[href='#projects']");
  await click(".posters a[data-project='workforce-operations-platform']");
  await click(".case .choices button:last-child", 820);
  await click(".back");
  await click("[data-project='red-tide']");
  if (await page.locator(".media-controls>button").count()) {
    await click(".media-controls>button");
    await click("dialog[open] .close", 500);
  }
  await click(".back");
  await click(".menu-trigger", 600);
  await click("nav a[href='#profile']");
  await click(".profile-actions .secondary");
  await page.waitForTimeout(820);
  await context.close();
  await video.saveAs(dir + "portfolio-tour.webm");
  await video.delete();
  console.log("Saved tour");
}
try {
  await stills(false);
  console.log("Desktop captures saved");
  await stills(true);
  console.log("Phone captures saved");
  await record();
} finally {
  await browser.close();
}
