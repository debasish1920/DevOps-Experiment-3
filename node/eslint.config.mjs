import js from "@eslint/js";
import globals from "globals";

export default defineConfig([
  js.configs.recommended,{
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
  }
]);
