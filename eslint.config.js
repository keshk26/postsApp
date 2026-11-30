// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const pluginQuery = require("@tanstack/eslint-plugin-query");

module.exports = defineConfig([
  expoConfig,
  pluginQuery.configs["flat/recommended"],
  {
    ignores: ["dist/*"]
  },
  {
    // Enforce arrow functions
    rules: {
      "func-style": ["error", "expression"],
      "prefer-arrow-callback": "error",
      // func-style allows `const x = function () {}`, so block that too
      "no-restricted-syntax": [
        "error",
        {
          selector: "VariableDeclarator > FunctionExpression[generator=false]",
          message: "Use an arrow function."
        },
        {
          // func-style skips default-exported functions
          selector: "ExportDefaultDeclaration > FunctionDeclaration",
          message: "Use an arrow function."
        }
      ],
      "prefer-const": "error",
      "react-hooks/exhaustive-deps": "error"
    }
  },
  {
    // TypeScript rules need the plugin that Expo registers for these files
    files: ["**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        // Same options as the Expo config
        {
          vars: "all",
          args: "none",
          ignoreRestSiblings: true,
          caughtErrors: "all"
        }
      ]
    }
  }
]);
