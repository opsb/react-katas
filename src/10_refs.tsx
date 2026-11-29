// Kata 10 — Refs (useRef for DOM access)

import { useRef } from "react";

export function FocusableInput() {
  // A text field next to a button labelled "Focus". When the user
  // clicks the button, the cursor jumps into the text field —
  // handy for "Skip to search" links and modal autofocus patterns.
  const ref = useRef<HTMLInputElement>(null);

  const applyFocus = () => {
    ref.current?.focus();
  }

  return <>
    <input ref={ref} /> 
    <button onClick={applyFocus}>Focus</button>
  </>;

}
