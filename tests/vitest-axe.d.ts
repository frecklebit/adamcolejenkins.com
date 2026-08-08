import 'vitest'
import type { AxeMatchers } from 'vitest-axe/matchers'

// Make the vitest-axe matchers (toHaveNoViolations) visible to TypeScript.
declare module 'vitest' {
  interface Assertion extends AxeMatchers {}
  interface AsymmetricMatchersContaining extends AxeMatchers {}
}
