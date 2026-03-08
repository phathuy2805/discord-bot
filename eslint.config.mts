import js from '@eslint/js'
import { Linter } from 'eslint'
import eslintPluginPrettierRecommnend from 'eslint-plugin-prettier/recommended'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import type { Options as PrettierOptions } from 'prettier'
import tseslint from 'typescript-eslint'

export default defineConfig([
    {
        files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
        plugins: {
            js,
        },
        extends: ['js/recommended'],
        languageOptions: { globals: globals.node },
    },
    tseslint.configs.recommended,
    eslintPluginPrettierRecommnend,
    {
        rules: {
            'prettier/prettier': [
                'error',
                {
                    arrowParens: 'always',
                    semi: false,
                    trailingComma: 'none',
                    tabWidth: 2,
                    endOfLine: 'auto',
                    useTabs: false,
                    singleQuote: true,
                    printWidth: 120,
                    jsxSingleQuote: true,
                } satisfies PrettierOptions,
            ],
            '@typescript-eslint/no-unused-vars': 'warn',
            '@typescript-eslint/no-explicit-any': 'warn',
        } satisfies Linter.RulesRecord,
        ignores: ['**/dist', '**/node_modules'],
    },
])
