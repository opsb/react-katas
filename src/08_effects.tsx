// Kata 08 — Effects

import { useEffect } from "react"

type Props = { title: string }

export function TitleSetter(_props: Props) {
  // While this component is on screen, the browser tab title shows
  // the `title` prop. When the component goes away, the previous
  // title is restored — nothing left lingering.
  useEffect(() => {
    const before = document.title;
    document.title = "kata";
    return () => {document.title = before};
  })
  return null
}
