import { createHighlighter } from '@tanstack/highlight/core'
import { css } from '@tanstack/highlight/languages/css'
import { html } from '@tanstack/highlight/languages/html'
import { js } from '@tanstack/highlight/languages/js'
import { json } from '@tanstack/highlight/languages/json'
import { shell } from '@tanstack/highlight/languages/shell'
import { ts } from '@tanstack/highlight/languages/ts'
import { createThemeCss } from '@tanstack/highlight/theme'
import { githubDarkTheme } from '@tanstack/highlight/themes/github-dark'
import { githubLightTheme } from '@tanstack/highlight/themes/github-light'

// Highlight síncrono (SSR): registra apenas as linguagens usadas na documentação.
// Aliases como 'bash' são normalizados para 'shell' pelo highlighter.
export const highlighter = createHighlighter({
  languages: [ts, js, shell, json, css, html]
})

export function highlightCode(code: string, lang: string): string {
  return highlighter.highlightToHtml(code, { lang })
}

// CSS de tema (classes th-*): light por padrão, dark via classe .dark no <html>
// (a mesma classe que o script de tema alterna em main.astro).
export const highlightThemeCss = createThemeCss({
  light: githubLightTheme,
  dark: githubDarkTheme,
  darkSelector: '.dark'
})
