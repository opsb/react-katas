# react-katas

Learn React 19 one failing test at a time.

## How it works

```sh
pnpm install
./run-katas          # watch mode (default)
./run-katas --run    # one-shot run
```

Vitest starts in watch mode. The runner is configured to:

- Run kata files in filename order (`01_*` → `28_*` → `appendix_*`)
- Stop at the first failing test (`bail: 1`, single fork, no parallelism)
- Re-run on save

Open the first kata's `src/01_jsx.tsx`, replace the `// TODO` with code that
satisfies the assertion in `tests/01_jsx.test.tsx`, save. Watch mode advances
to the next failing kata. Repeat.

If you want to skip ahead, comment out the `it(...)` blocks of the kata
blocking you — `bail: 1` will move on.

## Curriculum

### Hooks-era React (the main path)

| #  | Topic                  | Concept                                                                |
| -- | ---------------------- | ---------------------------------------------------------------------- |
| 01 | jsx                    | Return JSX, render an element                                          |
| 02 | props                  | Destructure, defaults, `children`                                      |
| 03 | conditional            | `&&`, ternary, early return                                            |
| 04 | lists                  | `map` + stable keys                                                    |
| 05 | state                  | `useState`                                                             |
| 06 | events                 | `onClick`, handler args                                                |
| 07 | controlled-inputs      | text / checkbox / select                                               |
| 08 | effects                | `useEffect`, cleanup                                                   |
| 09 | fetching               | async effect with loading/error                                        |
| 10 | refs                   | `useRef` for DOM focus                                                 |
| 11 | context                | `useContext` with `<Ctx value={…}>` shorthand                          |
| 12 | reducer                | `useReducer` for a todo list                                           |
| 13 | custom-hooks           | `useToggle`                                                            |
| 14 | memo                   | `React.memo`, `useMemo`, `useCallback`                                 |
| 15 | error-boundary         | class component catching render errors                                 |
| 16 | suspense               | `lazy` + `<Suspense>`                                                  |
| 17 | portals                | `createPortal` for a modal                                             |
| 18 | compound-components    | `<Tabs><Tab/></Tabs>` via context                                      |
| 19 | concurrent             | `useTransition`                                                        |

### React 19 specifics

| #  | Topic                  | Concept                                                                |
| -- | ---------------------- | ---------------------------------------------------------------------- |
| 20 | use-hook               | `use(promise)`, `use(context)` inside conditionals                     |
| 21 | actions                | `<form action={asyncFn}>`                                              |
| 22 | useActionState         | `[state, action, isPending]` form state                                |
| 23 | useFormStatus          | child reads parent form's pending state                                |
| 24 | useOptimistic          | optimistic UI, reconcile on resolve                                    |
| 25 | ref-as-prop            | pass `ref` as a prop, no `forwardRef`                                  |
| 26 | ref-cleanup            | return a cleanup fn from a ref callback                                |
| 27 | document-metadata      | `<title>`, `<meta>` inside components                                  |
| 28 | useDeferredValue-init  | `useDeferredValue(value, initialValue)`                                |

### Appendix — legacy patterns

These are the patterns React 19 has replaced. They're here so you can
recognise them in older codebases. Skip if you only need to write new code.

| #              | Topic                       | Replaced by                                  |
| -------------- | --------------------------- | -------------------------------------------- |
| appendix_01    | render-props                | hooks (kata 13)                              |
| appendix_02    | hoc                         | hooks (kata 13)                              |
| appendix_03    | `<Ctx.Provider>` syntax     | `<Ctx>` shorthand (kata 11)                  |
| appendix_04    | `forwardRef`                | ref-as-prop (kata 25)                        |
