// Kata 04 — Lists & keys

type Props = { items: string[] }

export function List({ items }: Props) {
  return <ul>{items.map((item) => 
    (<li>{item}</li>)
  )}</ul>
}
