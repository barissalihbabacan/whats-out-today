import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import tseslint from "typescript-eslint";

const definition =
  ":matches(FunctionDeclaration, ClassDeclaration, VariableDeclaration, TSTypeAliasDeclaration, TSInterfaceDeclaration, TSEnumDeclaration, ExportNamedDeclaration[declaration!=null], ExportDefaultDeclaration)";

const oneDefinition = {
  selector: `Program > ${definition} ~ ${definition}`,
  message: "One definition per file.",
};

const noMaxWidth = {
  selector: String.raw`:matches(Literal[value=/(^|[\s:])(max-w-|container(\s|$))/], TemplateElement[value.raw=/(^|[\s:])(max-w-|container(\s|$))/])`,
  message: "Pages fill the screen: no max-width.",
};

const designClass = String.raw`/(^|[\s:])-?(bg|text|font|leading|tracking|border|ring|shadow|fill|stroke|decoration|p[xytrblse]?|m[xytrblse]?|space-[xy]|gap(-[xy])?|rounded(-[a-z]+)?)-[\w\[(]/`;
const designMessage = "Design values come from the enums in src/enums.";

export default defineConfig([
  ...nextVitals,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    linterOptions: { noInlineConfig: true, reportUnusedDisableDirectives: "error" },
    rules: {
      "@typescript-eslint/ban-ts-comment": [
        "error",
        { "ts-expect-error": true, "ts-ignore": true, "ts-nocheck": true },
      ],
    },
  },
  {
    files: ["src/**/*.ts", "tests/**/*.ts", "scripts/**/*.ts", "functions/**/*.ts"],
    rules: { "no-restricted-syntax": ["error", oneDefinition, noMaxWidth] },
  },
  {
    files: ["src/**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        oneDefinition,
        {
          selector: `JSXAttribute[name.name='className'] Literal[value=${designClass}]`,
          message: designMessage,
        },
        {
          selector: `JSXAttribute[name.name='className'] TemplateElement[value.raw=${designClass}]`,
          message: designMessage,
        },
        { selector: "JSXAttribute[name.name='style']", message: designMessage },
        noMaxWidth,
      ],
    },
  },
  {
    files: ["**/*.{js,jsx,mjs,cjs}"],
    rules: {
      "no-restricted-syntax": ["error", { selector: "Program", message: "TypeScript only: no JavaScript files." }],
    },
  },
  globalIgnores([".next/**", "out/**", ".edition/**", "next-env.d.ts"]),
]);
