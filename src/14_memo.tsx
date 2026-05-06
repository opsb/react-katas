// Kata 14 — React.memo / useMemo / useCallback

import type { ReactElement } from 'react'

export let childRenderCount = 0
export function resetChildRenderCount() { childRenderCount = 0 }

type ChildProps = { label: string; onPing: () => void }

// TODO: wrap this component in React.memo so it only re-renders when its props
// have actually changed (referentially).
export function Child(_props: ChildProps): ReactElement {
  childRenderCount++
  // TODO: render <button onClick={onPing}>{label}</button>
  return <></>
}

export function Parent() {
  // TODO: useState count starting at 0 + a "+" button that increments it.
  // Pass <Child label="ping" onPing={...} /> a STABLE onPing via useCallback
  // so Child does not re-render when count changes.
  return null
}
