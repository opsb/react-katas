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
  // TODO: provide `locale` using the legacy <LocaleContext.Provider value={locale}> form.
  return <>{children}</>
}

export function CurrentLocale() {
  // TODO: useContext(LocaleContext) and render <p data-testid="locale">{locale}</p>.
  return null
}
