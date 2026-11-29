// Kata 14 — React.memo / useMemo / useCallback

import { memo, useState, type ReactElement } from 'react'

export let childRenderCount = 0
export function resetChildRenderCount() { childRenderCount = 0 }

type ChildProps = { label: string; onPing: () => void }

// Wrap this component so it only re-renders when its props
// actually change (referentially) — that's the whole point of
// the kata, since the test counts how many times it renders.
export const Child = memo(function(_props: ChildProps): ReactElement {
  childRenderCount++
  // Renders a button labelled `label` that calls `onPing` when clicked.
  return <></>
})

export function Parent() {
  // Holds a counter that starts at 0 and bumps up each time the user
  // clicks "+". Renders <Child label="ping" onPing={...} /> alongside
  // the counter. The trick: the `onPing` you pass down has to keep
  // the same identity across renders, otherwise the memoised Child
  // re-renders when the counter changes — and the test would catch it.
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count +1)}>+</button>
}
