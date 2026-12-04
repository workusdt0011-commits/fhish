import fs from "node:fs";
import { chromium } from "playwright";

const jar = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const browser = await chromium.launch({ headless: false });
const ctx = await browser.newContext();
await ctx.addCookies(Object.entries(jar.cookies ?? jar).map(([name, value]) => ({
  name, value, domain: ".google.com", path: "/", httpOnly: true, secure: true,
})));
const page = await ctx.newPage();
await page.goto("https://myaccount.google.com/", { waitUntil: "domcontentloaded" });
await page.screenshot({ path: "proof.png" });
console.log("landed:", page.url());
await page.waitForTimeout(120000);
