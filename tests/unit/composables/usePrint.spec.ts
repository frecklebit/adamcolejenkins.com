import { describe, it, expect, vi, afterEach } from 'vitest'
import { usePrint } from '@/composables/usePrint'

describe('usePrint', () => {
  afterEach(() => vi.restoreAllMocks())

  it('calls window.print', () => {
    const spy = vi.spyOn(window, 'print').mockImplementation(() => {})
    usePrint().print()
    expect(spy).toHaveBeenCalledOnce()
  })
})
