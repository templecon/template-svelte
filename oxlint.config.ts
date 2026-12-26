import createBase from "@concertypin/config/oxlint";
import createFrontendOxlintConfig from "@concertypin/config/oxlint/frontend";
import { type OxlintConfig, defineConfig } from "oxlint";

// Tailwind classes are linted by ESLint (eslint-plugin-better-tailwindcss):
// oxlint sees only the <script> blocks of .svelte files, not their markup.
const frontend = createFrontendOxlintConfig({});

// Annotate with the exported `OxlintConfig` type: the inferred type would reference
// oxlint's unexported `OxlintPluginSettings`, which breaks declaration emit (TS4082).
const config: OxlintConfig = defineConfig({
    env: {
        builtin: true,
    },
    options: {
        denyWarnings: true,
        typeAware: true,
        typeCheck: true,
        reportUnusedDisableDirectives: "error",
    },
    ignorePatterns: [
        "**/node_modules/**",
        "**/dist/**",
        "**/dist-ts/**",
        "**/coverage/**",
        "**/.cache/**",
        "**/.vscode/**",
        "**/.git/**",
        // Broken on purpose; `lint:canary` lints these.
        "tests/lint-canary/**",
    ],
    settings: frontend.settings,
    overrides: [
        {
            files: ["**/*.svelte"],
            rules: {
                "prefer-const": "off",
                "no-unassigned-vars": "off",
            },
        },
    ],
    extends: [createBase(), frontend],
});

export default config;
