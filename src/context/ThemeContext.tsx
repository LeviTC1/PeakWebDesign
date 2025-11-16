import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type ThemeMode = 'midnight' | 'lunar'

type ThemeContextValue = {
  mode: ThemeMode
  toggleMode: () => void
  palette: {
    accent: string
    surface: string
  }
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const palettes: Record<ThemeMode, ThemeContextValue['palette']> = {
  midnight: {
    accent: '#4BA3FF',
    surface: '#181C22',
  },
  lunar: {
    accent: '#5EF1B4',
    surface: '#1E2129',
  },
}

type ThemeProviderProps = {
  children: React.ReactNode
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [mode, setMode] = useState<ThemeMode>('midnight')

  useEffect(() => {
    document.documentElement.dataset.theme = mode
  }, [mode])

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      toggleMode: () => setMode((prev) => (prev === 'midnight' ? 'lunar' : 'midnight')),
      palette: palettes[mode],
    }),
    [mode],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
