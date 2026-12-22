import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

import { getTheme, toggleTheme, type Theme } from '../lib/theme'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => getTheme())
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`

  return (
    <button
      type="button"
      onClick={() => setTheme(toggleTheme())}
      aria-label={label}
      title={label}
      className="grid size-8 place-items-center rounded-[10px] border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
    >
      {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  )
}
