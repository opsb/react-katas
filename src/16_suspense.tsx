// Kata 16 — Suspense + lazy

// Loads `./16_suspense_inner` on demand — its bundle isn't fetched
// until LazyHost actually renders. While the chunk is on its way,
// a fallback line "Loading kata…" shows in its place; once the
// module arrives, its content takes over.

export function LazyHost() {
  return null
}
