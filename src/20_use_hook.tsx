// Kata 20 — The `use` hook (React 19)
//
// `use(promise)` unwraps a promise; render inside a Suspense boundary.
// `use(context)` works like useContext but can be called inside conditionals.

import { createContext } from 'react'

export const FlagContext = createContext<boolean>(false)

type AsyncProps = { promise: Promise<string> }
export function AsyncMessage(_props: AsyncProps) {
  // TODO: import { use } from 'react'.
  // Read the resolved value with use(promise) and render <p>{value}</p>.
  return null
}

type FlaggedProps = { showFlag: boolean }
export function Flagged(_props: FlaggedProps) {
  // TODO: only call use(FlagContext) when showFlag is true.
  // When showFlag is false, render <p>hidden</p>.
  // When true, render <p>flag: {flag ? 'on' : 'off'}</p>.
  return null
}
