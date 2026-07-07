import { defineConfig } from '@terrazzo/cli';
export default defineConfig({
  tokens: ['design-tokens/design-system.resolver.json'],
  plugins: [
    css(
      {permutations: [
        {
           input: { },
           prepare: (contents) => `:root {\n  color-scheme: light dark;\n  ${contents}\n}`,
          exclude: ["color.**"]
        },
        {
           input: {theme: "light" },
           prepare: (contents) => `:root {\n  color-scheme: light dark;\n  ${contents}\n}`,
          exclude: ["palette.**"]
         },
         {
           input: { theme: "dark" },
           prepare: (contents) => `@media (prefers-color-scheme: "dark"){\n   :root {\n    color-scheme: dark;\n    ${contents}\n }\n}`,
           exclude: ["palette.**"]

         },
      ]}
    ),
    js({
      properties:["$value", "$description", "aliasOf", "group"]
    })
  ],
  outDir: './dist/',
  lint: {
    build: { enabled: true },
    rules: {
      'core/valid-color': 'error',
      'core/valid-dimension': 'error',
      'core/valid-font-family': 'error',
      'core/valid-font-weight': 'error',
      'core/valid-duration': 'error',
      'core/valid-cubic-bezier': 'error',
      'core/valid-number': 'error',
      'core/valid-link': 'error',
      'core/valid-boolean': 'error',
      'core/valid-string': 'error',
      'core/valid-stroke-style': 'error',
      'core/valid-border': 'error',
      'core/valid-transition': 'error',
      'core/valid-shadow': 'error',
      'core/valid-gradient': 'error',
      'core/valid-typography': 'error',
      'core/consistent-naming': 'warn'
    }
  }
});
import css from '@terrazzo/plugin-css';
import js from '@terrazzo/plugin-js';