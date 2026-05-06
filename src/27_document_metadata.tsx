// Kata 27 — Document metadata (React 19)
//
// React 19 hoists <title>, <meta>, <link> rendered inside components into <head>.

type Props = { title: string; description: string }

export function PageHead(_props: Props) {
  // TODO: render <title>{title}</title> and
  //              <meta name="description" content={description} />.
  // No need to import anything special — just JSX.
  return null
}
