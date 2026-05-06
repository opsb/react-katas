import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { OrderedSequencer } from './tests/sequencer'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const allKataTests = readdirSync(resolve(here, 'tests'))
  .filter((f) => f.endsWith('.test.tsx'))
  .map((f) => resolve(here, 'tests', f))

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['./tests/setup.ts'],
    bail: 1,
    fileParallelism: false,
    sequence: {
      shuffle: false,
      concurrent: false,
      sequencer: OrderedSequencer,
    },
    pool: 'forks',
    poolOptions: { forks: { singleFork: true } },
    // On any kata src or test edit, re-run the entire kata suite so that
    // bail:1 + the ordered sequencer always surface the next unsolved kata
    // (instead of just re-running the test whose source you just fixed).
    watchTriggerPatterns: [
      {
        pattern: /(src|tests)\/.*\.(ts|tsx)$/,
        testsToRun: () => allKataTests,
      },
    ],
  },
})
