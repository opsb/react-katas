// Kata 28 — useDeferredValue with initialValue (React 19)
//
// React 19 added a second arg: useDeferredValue(value, initialValue).
// On the first render the deferred value equals initialValue;
// on later renders it tracks the latest value.

type Props = { query: string }

export function SearchEcho(_props: Props) {
  // Echoes the search query, with a twist: on the very first render
  // the line shows the placeholder "(loading)" instead of the real
  // query — the deferred value catches up on the next render.
  // (The echo line is tagged `data-testid="echo"` for the test.)
  return null
}
