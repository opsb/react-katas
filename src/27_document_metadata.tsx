// Kata 27 — Document metadata (React 19)
//
// React 19 hoists <title>, <meta>, <link> rendered inside components into <head>.

type Props = { title: string; description: string }

export function PageHead(_props: Props) {
  // Sets the page title and meta description. In React 19 you just
  // render <title> and <meta> elements right inside this component
  // — React lifts them up into the document head for you.
  return null
}
