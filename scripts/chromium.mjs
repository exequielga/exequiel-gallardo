import { chromium } from "playwright";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
const local =
  homedir() +
  "/AppData/Local/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-win64/chrome-headless-shell.exe";
export const browser = (options = {}) =>
  chromium.launch({
    ...options,
    executablePath:
      process.env.CHROME_PATH || (existsSync(local) ? local : undefined),
  });
