import React, { createContext, useCallback, useContext, useMemo } from "react"
import { ThemeProvider as StyledThemeProvider } from "styled-components"
import { themes, ThemeMode } from "@styles/themes"
import { GlobalStyles } from "@styles/global-styles"
import { useLocalStorage } from "@hooks/useLocalStorage"

interface ThemeContextValue {
  mode: ThemeMode
  toggle: () => void
  setMode: (mode: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

/**
 * Provider de tema: mantem a preferencia (light/dark) no localStorage e injeta
 * o tema no styled-components. Habilita o dark mode alternavel pedido na spec.
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useLocalStorage<ThemeMode>("fintrack:theme", "light")

  const toggle = useCallback(() => {
    setMode((prev) => (prev === "light" ? "dark" : "light"))
  }, [setMode])

  const value = useMemo(() => ({ mode, toggle, setMode }), [mode, toggle, setMode])

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider theme={themes[mode]}>
        <GlobalStyles />
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme deve ser usado dentro de <ThemeProvider>")
  return ctx
}
