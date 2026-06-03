const fs = require("fs");
const path = require("path");
const { chromium } = require("../notification-frontend/node_modules/playwright");

const root = path.resolve(__dirname, "..");
const videoDir = path.join(root, "demo-video-temp");
const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";

async function main() {
  fs.rmSync(videoDir, { recursive: true, force: true });
  fs.mkdirSync(videoDir, { recursive: true });

  const browser = await chromium.launch({
    executablePath: edgePath,
    headless: true,
  });
  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 },
    recordVideo: {
      dir: videoDir,
      size: { width: 1366, height: 768 },
    },
  });
  const page = await context.newPage();

  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(root, "notification-frontend-home.png"), fullPage: true });

  await page.getByRole("button").filter({ hasText: "CSX Corporation" }).click();
  await page.waitForTimeout(800);
  await page.getByLabel("Type").selectOption("placement");
  await page.waitForTimeout(900);
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.waitForTimeout(900);
  await page.getByRole("link", { name: "Priority" }).click();
  await page.waitForLoadState("networkidle");
  await page.waitForSelector(".notificationRow, .stateBox.error", { timeout: 15000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(root, "notification-frontend-priority.png"), fullPage: true });

  await page.getByRole("button").filter({ hasText: "Infosys internship" }).click();
  await page.waitForTimeout(900);
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(900);

  const video = page.video();
  await context.close();
  await browser.close();

  if (!video) {
    throw new Error("Playwright did not create a video artifact");
  }

  const videoPath = await video.path();
  fs.copyFileSync(videoPath, path.join(root, "notification-frontend-demo.webm"));
  fs.rmSync(videoDir, { recursive: true, force: true });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
