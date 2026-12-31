import { defineConfig, globalIgnores } from 'eslint/config'

import globals from 'globals'

import js from '@eslint/js'
import ts from 'typescript-eslint'

import stylistic from '@stylistic/eslint-plugin'

import astro from 'eslint-plugin-astro'

import tailwindcss from 'eslint-plugin-tailwindcss'

import vitest from '@vitest/eslint-plugin'

export default defineConfig([
  globalIgnores(['node_modules', 'dist', 'coverage', '.astro', '**/*.astro']),
  js.configs.recommended,
  ts.configs.recommended,
  {
    name: 'stylistic/customize',
    ...stylistic.configs.customize({
      indent: 2,
      quotes: 'single',
      quoteProps: 'consistent',
      semi: false,
      jsx: true,
      jsxQuotes: 'double',
      commaDangle: 'never',
      braceStyle: '1tbs',
      objectCurlySpacing: true,
      arrowParens: 'always'
    })
  },
  astro.configs['flat/recommended'],
  {
    name: 'tailwindcss/recommended',
    ...tailwindcss.configs.recommended,
    settings: {
      tailwindcss: {
        cssConfigPath: 'src/layouts/globals.css'
      }
    }
  },
  {
    files: ['**/*.{spec,test}.ts?(x)'],
    languageOptions: {
      globals: {
        ...globals.vitest
      }
    },
    ...vitest.configs.recommended
  }
])
