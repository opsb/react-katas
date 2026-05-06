import { BaseSequencer } from 'vitest/node'
import type { TestSpecification } from 'vitest/node'

// Run kata test files in lexicographic filename order so that `bail: 1`
// surfaces the *first* unimplemented kata rather than a random one.
export class OrderedSequencer extends BaseSequencer {
  async sort(files: TestSpecification[]): Promise<TestSpecification[]> {
    return [...files].sort((a, b) => a.moduleId.localeCompare(b.moduleId))
  }
}
