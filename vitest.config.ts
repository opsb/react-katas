import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { OrderedSequencer } from './tests/sequencer'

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
  },
})
