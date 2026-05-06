// Kata 11 — Context
//
// React 19: prefer the `<Ctx value={…}>` shorthand over `<Ctx.Provider>`.

import { createContext } from 'react'
import type { ReactNode } from 'react'

export type Theme = 'light' | 'dark'
export const ThemeContext = createContext<Theme>('light')

export function ThemedButton() {
  // TODO: read the theme via useContext and render
  //       <button data-theme={theme}>Click</button>.
  return null
}

export function ThemedApp({ theme, children }: { theme: Theme; children: ReactNode }) {
  // TODO: provide the theme using the React 19 shorthand:
  //       <ThemeContext value={theme}>{children}</ThemeContext>
  return <>{children}</>
}
