// Kata 09 — Fetching with loading / error states
//
// In modern React, prefer Suspense + use(promise) (see kata 20).
// This kata is the imperative pattern you'll still see in older code.

type Props = { fetcher: () => Promise<string[]> }

export function UserList(_props: Props) {
  // TODO: in useEffect, call fetcher() and store the result.
  // Render <p>Loading...</p> while pending,
  //        <p>Error</p> if it rejects,
  //        otherwise a <ul> with one <li> per item.
  return null
}
