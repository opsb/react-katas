// Kata 26 — Ref callback cleanup (React 19)
//
// A ref callback may now return a cleanup function, called when the
// element is detached or the ref changes — like useEffect cleanup.

type Props = {
  onAttach: (el: HTMLDivElement) => void
  onDetach: () => void
  visible: boolean
}

export function Tracked(_props: Props) {
  // TODO: render <div ref={node => { ... }}>watched</div> only when visible.
  // The ref callback should call onAttach(node) on attach
  //   and return a cleanup that calls onDetach().
  return null
}
