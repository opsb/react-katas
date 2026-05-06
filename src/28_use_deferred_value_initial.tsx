// Kata 28 — useDeferredValue with initialValue (React 19)
//
// React 19 added a second arg: useDeferredValue(value, initialValue).
// On the first render the deferred value equals initialValue;
// on later renders it tracks the latest value.

type Props = { query: string }

export function SearchEcho(_props: Props) {
  // TODO: const deferred = useDeferredValue(query, '(loading)').
  // Render <p data-testid="echo">{deferred}</p>.
  return null
}
