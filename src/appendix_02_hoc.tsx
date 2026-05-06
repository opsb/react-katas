// Appendix 02 — Higher-order components (legacy)
//
// Replaced by custom hooks (kata 13). Kept for codebase archaeology.
//
// Usage:
//   const CountedThing = withCounter(Thing)
//   <CountedThing /> renders Thing with `count` and `increment` props injected.

import type { ComponentType } from 'react'

type Injected = { count: number; increment: () => void }

export function withCounter<P extends object>(_Wrapped: ComponentType<P & Injected>) {
  // TODO: return a function component that holds count state
  //       and renders <Wrapped {...props} count={count} increment={increment} />.
  return function Wrapper(_props: P) {
    return null
  }
}
