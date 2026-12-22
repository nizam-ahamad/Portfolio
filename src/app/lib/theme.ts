export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

const themeColors: Record<Theme, string> = {
  light: '#f2efe9',
  dark: '#111110',
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be blocked; the toggle still works for this page view.
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme])
}

export function toggleTheme(): Theme {
  const next = getTheme() === 'dark' ? 'light' : 'dark'
  applyTheme(next)
  return next
}
