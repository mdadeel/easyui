import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";

// Mirrors packages/react/eslint.config.js so the gallery is held to the same
// rules as the library, plus the Node build scripts and the Worker entry.
export default tseslint.config(
  { ignores: ["dist", "node_modules"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: {
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.flatConfigs.recommended.rules,
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      // Overflowing code blocks (<pre>) and scroll regions must be reachable by
      // keyboard to scroll them (axe: scrollable-region-focusable), the same
      // reason packages/react's Table allows tabIndex on its wrapper.
      "jsx-a11y/no-noninteractive-tabindex": ["error", { tags: ["pre"], roles: ["tabpanel", "region"] }],
      // The library's Input renders a native <input>, so nesting it in <label> labels it.
      "jsx-a11y/label-has-associated-control": ["error", { controlComponents: ["Input"] }],
    },
  },
  {
    files: ["**/*.mjs"],
    languageOptions: {
      globals: { ...globals.node, ...globals.serviceworker },
    },
  },
);
