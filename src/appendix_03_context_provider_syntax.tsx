// Appendix 03 — `<Context.Provider>` syntax (legacy)
//
// Pre-React-19 you wrote <Ctx.Provider value={…}>. React 19 added the
// shorthand <Ctx value={…}> (kata 11). The .Provider form still works,
// so you'll see both in the wild — this kata makes you write the old one
// once so you recognise it.

import { createContext } from 'react'
import type { ReactNode } from 'react'

export const LocaleContext = createContext<string>('en')

export function LocaleProvider({ locale, children }: { locale: string; children: ReactNode }) {
  // Wraps its children with a locale, making it available to any
  // descendant that asks for it.
  // Specifically using the legacy <LocaleContext.Provider value={…}>
  // form — that's the whole reason this appendix exists. Compare
  // with kata 11, which uses the React 19 shorthand.
  return <>{children}</>
}

export function CurrentLocale() {
  // Reads the surrounding locale and renders it inside a paragraph
  // tagged `data-testid="locale"`.
  return null
}
