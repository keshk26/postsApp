// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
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
      ]
    }
  }
]);
