import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

interface ThemeToggleProps {
  /** Use light-on-dark styling when the header sits over the hero image. */
  inverted?: boolean
}

export default function ThemeToggle({ inverted = false }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle light and dark mode"
      title="Toggle light and dark mode"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      suppressHydrationWarning
      className={`relative inline-flex h-7 w-[52px] shrink-0 items-center rounded-full border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wp-yellow focus-visible:ring-offset-2 ${
        inverted
          ? 'border-white/35 bg-white/15 focus-visible:ring-offset-wp-forest'
          : 'border-wp-forest/25 bg-wp-forest/5 focus-visible:ring-offset-wp-cream dark:border-white/25 dark:bg-white/10 dark:focus-visible:ring-offset-wp-night'
      }`}
    >
      <Sun
        size={12}
        aria-hidden="true"
        className={`absolute left-[8px] opacity-0 transition-opacity duration-300 dark:opacity-40 ${
          inverted ? 'text-white/60' : 'text-wp-forest/60 dark:text-white/50'
        }`}
      />
      <Moon
        size={12}
        aria-hidden="true"
        className={`absolute right-[8px] opacity-40 transition-opacity duration-300 dark:opacity-0 ${
          inverted ? 'text-white/60' : 'text-wp-forest/60 dark:text-white/50'
        }`}
      />
      <span className="absolute left-[3px] flex h-[22px] w-[22px] translate-x-0 items-center justify-center rounded-full bg-white text-wp-forest shadow-sm transition-transform duration-300 dark:translate-x-[26px] dark:bg-wp-gold dark:text-[#1B3A20]">
        <Sun size={12} aria-hidden="true" className="dark:hidden" />
        <Moon size={12} aria-hidden="true" className="hidden dark:block" />
      </span>
    </button>
  )
}
