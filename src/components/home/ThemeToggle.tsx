/**
 * ThemeToggle 组件
 * 暗色/亮色主题切换按钮
 */
import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'
import styles from './ThemeToggle.module.css'
import type { HomepageThemeToggleCopy } from '@/lib/homepage-runtime-copy'

interface ThemeToggleProps {
  className?: string
  locale: string
  copy: HomepageThemeToggleCopy
}

type Theme = 'light' | 'dark' | undefined

// The tokens in theme.css key off the `dark` class; the site's own CSS keys off data-theme. Set both.
function applyTheme(theme: 'light' | 'dark') {
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export default function ThemeToggle({ className = '', locale: _locale, copy }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme>(undefined)

  // 初始化主题 - 与 Starlight 同步
  useEffect(() => {
    const storedValue = localStorage.getItem('starlight-theme')
    const stored: Theme | null = storedValue === 'light' || storedValue === 'dark' ? storedValue : null
    const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    let initialTheme: Theme

    if (stored) {
      // 用户已有主题偏好,使用其选择
      initialTheme = stored
    } else {
      // 用户无主题偏好,应用智能默认
      initialTheme = system
    }

    setTheme(initialTheme)
    applyTheme(initialTheme)

    // 监听 Starlight 主题变化（从其他页面切换回来时）
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'starlight-theme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        const newTheme: Exclude<Theme, undefined> = e.newValue
        setTheme(newTheme)
        applyTheme(newTheme)
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  // 切换主题 - 与 Starlight 同步
  const toggleTheme = () => {
    const newTheme: Exclude<Theme, undefined> = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('starlight-theme', newTheme)
    applyTheme(newTheme)
  }

  return (
    <button
      className={`${styles.themeToggle} ${className}`}
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? copy.lightMode : copy.darkMode}
      title={theme === 'dark' ? copy.lightMode : copy.darkMode}
    >
      {theme === 'light' ? (
        // Sun icon for light mode
        <Sun className={styles.icon} />
      ) : (
        // Moon icon for dark mode
        <Moon className={styles.icon} />
      )}
    </button>
  )
}
