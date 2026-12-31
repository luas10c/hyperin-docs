import pt from '#/locales/pt.json'
import en from '#/locales/en.json'
import ru from '#/locales/ru.json'
import zh from '#/locales/zh.json'
import ja from '#/locales/ja.json'
import ko from '#/locales/ko.json'
import fr from '#/locales/fr.json'
import de from '#/locales/de.json'
import it from '#/locales/it.json'

export const locales = [
  { code: 'pt', label: 'Português' },
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' }
] as const

export type LocaleCode = (typeof locales)[number]['code']

// pt.json é a fonte da tipagem: qualquer locale sem todas as chaves
// vira erro de compilação aqui.
const dictionaries: Record<LocaleCode, typeof pt> = { pt, en, ru, zh, ja, ko, fr, de, it }

const STORAGE_KEY = 'locale-preference'

export function isLocaleCode(value: string | null | undefined): value is LocaleCode {
  return locales.some((locale) => locale.code === value)
}

export function getLocaleFromPath(pathname: string): LocaleCode {
  const first = pathname.split('/').filter(Boolean)[0]
  return isLocaleCode(first) ? first : 'pt'
}

export function stripLocalePrefix(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean)
  if (isLocaleCode(segments[0])) segments.shift()
  const rest = segments.join('/')
  return rest ? `/${rest}` : '/'
}

export function localePath(path: string, locale: LocaleCode): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `/${locale}${normalized === '/' ? '' : normalized}`
}

export function switchLocaleInPath(pathname: string, nextLocale: LocaleCode): string {
  const rest = stripLocalePrefix(pathname)
  return localePath(rest, nextLocale)
}

export function localeStaticPaths() {
  return locales.map(({ code }) => ({ params: { lang: code } }))
}

export function getStoredLocale(): LocaleCode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isLocaleCode(stored)) return stored
  } catch {
    // localStorage indisponível: cai para o idioma do navegador.
  }

  const browser = navigator.language?.split('-')[0]
  return isLocaleCode(browser) ? browser : 'pt'
}

export function storeLocale(locale: LocaleCode): void {
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Sem persistência, o idioma vale só para esta sessão.
  }
}

export function t(key: string, locale?: LocaleCode): string {
  const resolved = locale
    ?? (typeof window !== 'undefined'
      ? getLocaleFromPath(window.location.pathname)
      : 'pt')
  const dict: unknown = dictionaries[resolved] ?? dictionaries.pt
  const value = key
    .split('.')
    .reduce<unknown>(
      (node, part) =>
        node != null && typeof node === 'object'
          ? (node as Record<string, unknown>)[part]
          : undefined,
      dict
    )
  return typeof value === 'string' ? value : key
}

/**
 * Aplica o locale aos elementos marcados no HTML:
 * - data-i18n="nav.guide"            → textContent
 * - data-i18n-placeholder="search.placeholder"
 * - data-i18n-aria-label="search.aria"
 * Também atualiza <html lang> e os botões do seletor de idioma.
 */
export function applyLocale(locale: LocaleCode): void {
  document.documentElement.lang = locale

  for (const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.getAttribute('data-i18n')
    if (key) el.textContent = t(key, locale)
  }
  for (const el of document.querySelectorAll('[data-i18n-placeholder]')) {
    const key = el.getAttribute('data-i18n-placeholder')
    if (key) el.setAttribute('placeholder', t(key, locale))
  }
  for (const el of document.querySelectorAll('[data-i18n-aria-label]')) {
    const key = el.getAttribute('data-i18n-aria-label')
    if (key) el.setAttribute('aria-label', t(key, locale))
  }

  for (const el of document.querySelectorAll('[data-locale-current]')) {
    el.textContent = locale.toUpperCase()
  }
  for (const el of document.querySelectorAll('[data-locale-option]')) {
    const active = el.getAttribute('data-locale-option') === locale
    el.setAttribute('aria-pressed', String(active))
    el.classList.toggle('text-accent', active)
  }
}
