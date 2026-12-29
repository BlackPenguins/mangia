import globals from "globals";

export default [
  {
    files: ["**/*.js"],
    ignores: ["node_modules/**"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
          ...globals.node
      }
    },
    rules: {
      semi: ["error", "always"],
      "no-unused-vars": "warn",
      "no-unused-private-class-members": "warn",
      "no-undef": "error",
      "no-console": "off"
    }
  }
];