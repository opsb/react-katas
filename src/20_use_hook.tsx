// Kata 20 — The `use` hook (React 19)
//
// `use(promise)` unwraps a promise; render inside a Suspense boundary.
// `use(context)` works like useContext but can be called inside conditionals.

import { createContext } from 'react'

export const FlagContext = createContext<boolean>(false)

type AsyncProps = { promise: Promise<string> }
export function AsyncMessage(_props: AsyncProps) {
  // Suspense-friendly: unwraps the supplied `promise` and renders
  // its resolved string. While the promise is still pending, this
  // throws upwards so the surrounding Suspense boundary can show
  // a fallback.
  return null
}

type FlaggedProps = { showFlag: boolean }
export function Flagged(_props: FlaggedProps) {
  // Reads the surrounding flag context, but only when `showFlag` is
  // true. When `showFlag` is false, the context isn't read at all
  // and the line just says "hidden". When true, the line shows
  // "flag: on" or "flag: off" depending on the current flag value.
  return null
}
