// Kata 11 — Context
//
// React 19: prefer the `<Ctx value={…}>` shorthand over `<Ctx.Provider>`.

import { createContext, useContext, useState } from 'react'
import type { ReactNode, JSX } from 'react'

export type Theme = 'light' | 'dark'
export type ThemeApi = {
  toggle: () => void,
  theme: Theme
}
export const ThemeContext = createContext<ThemeApi | null>(null)


const ThemeProvider = ({children, initialTheme} : {children: JSX.Node, initialTheme: Theme}) => {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  const toggle = () => {setTheme(theme === "light" ? "dark" : "light")};

  return <ThemeContext value={{toggle, theme}}>{children}</ThemeContext>
}

const useTheme = () => {
  const ctx = useContext(ThemeContext);

  return ctx || {theme: "light", toggle: () => {}};
}

export function ThemedButton() {
  // Reads the current theme from the surrounding context and
  // renders a button labelled "Click", carrying `data-theme={theme}`.
  // With no provider above it, the theme falls back to "light".
  const {theme, toggle} = useTheme();
  return <button data-theme={theme} onClick={toggle}>Click</button>
}

export function ThemedApp({ theme, children }: { theme: Theme; children: ReactNode }) {
  // Wraps its children with a theme value, making `theme` available
  // to any descendant that asks for it (using the React 19 shorthand
  // — pass `value` directly to the context, no `.Provider`).
  return <ThemeProvider initialTheme={theme}>{children}</ThemeProvider>
}
