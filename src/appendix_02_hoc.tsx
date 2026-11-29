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
  // Wraps a component, giving it a `count` and an `increment`
  // function injected as extra props. The inner component doesn't
  // need to know they came from a wrapper — they look like its
  // own props.
  return function Wrapper(_props: P) {
    return null
  }
}
