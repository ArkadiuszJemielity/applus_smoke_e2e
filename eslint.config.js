const js = require("@eslint/js");
const tseslint = require("typescript-eslint");
const globals = require("globals");
const playwright = require("eslint-plugin-playwright");

module.exports = [
  {
    ignores: [
      "node_modules/",
      "dist/",
      "test-results/",
      "playwright-report/",
      "playwright/.cache/",
      "eslint.config.js",
    ],
  },

  ...tseslint.configs.strict,

  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.browser,
      },
      parserOptions: {
        project: true,
        tsconfigRootDir: __dirname,
      },
    },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/await-thenable": "error",
    },
  },

  {
    files: ["pages/**", "tests/**", "utils/**", "enums/**", "fixtures/**"],
    ...playwright.configs["flat/recommended"],
    rules: {
      ...playwright.configs["flat/recommended"].rules,
      "no-console": "off",
      "playwright/no-wait-for-timeout": "error",
      "playwright/no-focused-test": "error",
      "playwright/no-element-handle": "error",
      "playwright/no-page-pause": "error",
      "playwright/no-force-option": "error",
      "playwright/prefer-locator": "error",
      "playwright/prefer-web-first-assertions": "error",
      "playwright/require-top-level-describe": "error",
      "playwright/prefer-strict-equal": "error",
      "playwright/prefer-to-be": "error",
      "playwright/prefer-to-have-length": "error",
      "playwright/valid-expect": "error",
      "playwright/no-useless-not": "error",
      "playwright/expect-expect": "off",
      "playwright/missing-playwright-await": "error",
      "playwright/no-conditional-in-test": "warn",
      "playwright/no-nested-step": "warn",
      "playwright/no-skipped-test": "warn",
      "playwright/no-networkidle": "error",
    },
  },
];
