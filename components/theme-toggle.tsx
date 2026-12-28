'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { THEME_STORAGE_KEY } from '@/lib/tasks'

const THEME_MAX_AGE_SECONDS = 60 * 60 * 24 * 365

type Theme = 'dark' | 'light'

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'dark' || stored === 'light' ? stored : null
  } catch {
    return null
  }
}

function writeThemeCookie(theme: Theme) {
  // Cookie dibaca server saat render awal supaya tidak ada kedipan tema.
  document.cookie = `${THEME_STORAGE_KEY}=${theme}; path=/; max-age=${THEME_MAX_AGE_SECONDS}; samesite=lax`
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    function syncTheme() {
      const stored = readStoredTheme()
      if (stored) {
        applyTheme(stored)
        writeThemeCookie(stored)
        setIsDark(stored === 'dark')
        return
      }
      applyTheme(media.matches ? 'dark' : 'light')
      setIsDark(media.matches)
    }

    syncTheme()
    setMounted(true)
    media.addEventListener('change', syncTheme)
    return () => media.removeEventListener('change', syncTheme)
  }, [])

  function toggleTheme() {
    const next: Theme = isDark ? 'light' : 'dark'
    setIsDark(next === 'dark')
    applyTheme(next)
    writeThemeCookie(next)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Cookie sudah menyimpan pilihan ini, jadi tema tetap bertahan.
    }
  }

  const label = isDark ? 'Gunakan mode terang' : 'Gunakan mode gelap'

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-lg"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="size-10 rounded-full border-border bg-card text-foreground shadow-sm hover:bg-muted"
    >
      {mounted && isDark ? (
        <Sun className="size-[18px]" aria-hidden="true" />
      ) : (
        <Moon className="size-[18px]" aria-hidden="true" />
      )}
    </Button>
  )
}
