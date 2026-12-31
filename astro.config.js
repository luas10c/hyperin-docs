import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  output: 'static',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en', 'ru', 'zh', 'ja', 'ko', 'fr', 'de', 'it'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false
    }
  },
  image: {
    domains: ['github.com']
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      tsconfigPaths: true
    },

    test: {
      environment: 'happy-dom',
      setupFiles: ['tests/setup.ts'],
      include: ['src/**/*.{spec,test}.{ts,tsx}'],

      coverage: {
        provider: 'v8',
        reporter: ['text', 'html', 'lcov'],

        include: ['src/**/*.{ts,tsx}'],
        exclude: [
          'src/**/*.d.ts',
          'src/**/index.{ts,tsx}',

          'src/app.tsx',
          'src/main.tsx',
          'src/router.tsx',

          'src/layouts/**'
        ],

        thresholds: {
          branches: 90,
          functions: 90,
          lines: 90,
          statements: 90
        }
      }
    }
  },
  server: {
    host: '0.0.0.0'
  }
})
