import js from "@eslint/js";
import vue from "eslint-plugin-vue";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import ts from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist", "test-results", "playwright-report"]),
  js.configs.recommended,
  ...ts.configs.recommended,
  ...vue.configs["flat/essential"],
  { files: ["**/*.vue"], languageOptions: { parserOptions: { parser: ts.parser }, globals: globals.browser } },
  { files: ["e2e/*.mjs", "*.config.*", "scripts/*"], languageOptions: { globals: globals.node } },
  {
    // Recommendations come from plain data and plain functions, so they can be tested on their own.
    files: ["src/engine/**", "src/data/**"],
    rules: {
      "no-restricted-imports": ["error", { patterns: ["vue", "vue-router", "*.vue"] }],
      "no-restricted-globals": ["error", "window", "document", "localStorage", "navigator", "fetch", "Date"],
    },
  },
]);
