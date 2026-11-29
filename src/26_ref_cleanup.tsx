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
  // A small element labelled "watched", on screen only while
  // `visible` is true. When it shows up in the DOM, `onAttach` is
  // called with the element. When it goes away — because `visible`
  // flipped to false, or the component itself unmounted —
  // `onDetach` is called.
  // (React 19 lets a ref callback return a cleanup function.
  // That's the whole point of the kata.)
  return null
}
