// Kata 13 — Custom hooks

import { useState } from "react";

export function useToggle(initial = false): [boolean, () => void] {
  // A reusable on/off switch. Returns the current boolean and a
  // function that flips it — e.g. `const [open, toggle] = useToggle()`.
  const [isOn, setOn] = useState(initial);
  return [isOn, () => {setOn(!isOn)}]
}

export function ToggleDemo() {
  // A single button whose label flips between "off" and "on" each
  // time it's clicked, driven by useToggle.
  const [isOn, toggle] = useToggle(false);
  return <button onClick={toggle}>{isOn ? "on" : "off"}</button>
}
