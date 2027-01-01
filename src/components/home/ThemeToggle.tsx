/**
 * ThemeToggle 组件
 * 暗色/亮色主题切换按钮
 */
import { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react'
import { readThemeMode, resolveTheme, restoreTheme, setThemeMode, watchSystemTheme, type Theme } from '@hagicode/hagilight-core/theme'
import styles from './ThemeToggle.module.css'
import type { HomepageThemeToggleCopy } from '@/lib/homepage-runtime-copy'

interface ThemeToggleProps {
  className?: string
  locale: string
  copy: HomepageThemeToggleCopy
}

// Starlight's storage key, so a choice made on a docs page carries over here. Unset follows the system.
const THEME_OPTIONS = { storageKey: 'starlight-theme', defaultMode: 'system' as const }

export default function ThemeToggle({ className = '', locale: _locale, copy }: ThemeToggleProps) {
  const [theme, setTheme] = useState<Theme | undefined>(undefined)

  // 初始化主题 - 与 Starlight 同步
  useEffect(() => {
    // Apply the stored choice (or the system's) to <html>, then mirror it into state for the icon.
    restoreTheme(THEME_OPTIONS)
    setTheme(resolveTheme(readThemeMode(THEME_OPTIONS) ?? 'system'))

    // 跟随系统（未设置偏好时）
    const stopWatching = watchSystemTheme(THEME_OPTIONS)
    const syncTheme = () => setTheme(resolveTheme(readThemeMode(THEME_OPTIONS) ?? 'system'))

    // 监听 Starlight 主题变化（从其他页面切换回来时）
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === THEME_OPTIONS.storageKey) syncTheme()
    }

    window.addEventListener('storage', handleStorageChange)
    return () => {
      stopWatching()
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  // 切换主题 - 与 Starlight 同步
  const toggleTheme = () => {
    const newTheme: Theme = theme === 'dark' ? 'light' : 'dark'
    setThemeMode(newTheme, THEME_OPTIONS)
    setTheme(newTheme)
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
