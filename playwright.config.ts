import { defineConfig, devices } from "@playwright/test";
import * as dotenv from "dotenv";
import { resolveWebServerUrl } from "./utils/urlProviderUtils";

if (!process.env.CI) {
  dotenv.config({ quiet: true });
}

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : "50%",
  reporter: [
    ["list", { printSteps: true }],
    ["html", { outputFolder: "./playwright-report" }],
    ["junit", { outputFile: "junit-report.xml" }],
    // [
    //   'json',
    //   {
    //     outputFile: './playwright-report/test-results.json',
    //   },
    // ],
  ],
  use: {
    baseURL: resolveWebServerUrl(),
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    testIdAttribute: "data-automation_id",
    locale: "de-DE",
    timezoneId: "Europe/Berlin",
  },
  timeout: 60 * 1000,
  expect: {
    timeout: 20 * 1000,
  },
  projects: [
    {
      name: "setup",
      testMatch: /setup\/global-setup\.ts/,
      teardown: "global-teardown",
    },

    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
      dependencies: ["setup"],
    },
    {
      name: "global-teardown",
      testMatch: /teardown\/global-teardown\.ts/,
    },
  ],
});
