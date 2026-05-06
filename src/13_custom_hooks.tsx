// Kata 13 — Custom hooks

export function useToggle(_initial = false): [boolean, () => void] {
  // TODO: return [value, toggle] where toggle flips the boolean.
  return [false, () => {}]
}

export function ToggleDemo() {
  // TODO: use useToggle to render <button>{on ? 'on' : 'off'}</button>.
  // Clicking the button flips the label.
  return null
}
