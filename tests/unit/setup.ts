import { expect } from 'vitest'
import * as matchers from 'vitest-axe/matchers'

// Register the axe accessibility matcher (toHaveNoViolations) for unit tests.
expect.extend(matchers)
