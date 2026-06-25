import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { mount } from '@vue/test-utils'
import { useTypedHeadline } from '@/composables/useTypedHeadline'

const construct = vi.fn()
const destroy = vi.fn()

// Mock Typed.js so no real timers/DOM animation run in tests.
vi.mock('typed.js', () => ({
  default: class {
    constructor(el: Element, opts: unknown) {
      construct(el, opts)
    }
    destroy() {
      destroy()
    }
  },
}))

function harness(words: string[]) {
  return defineComponent({
    setup() {
      const target = ref<HTMLElement | null>(null)
      useTypedHeadline(target, words)
      return () => h('span', { ref: target })
    },
  })
}

function setReducedMotion(matches: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia
}

describe('useTypedHeadline', () => {
  beforeEach(() => {
    construct.mockClear()
    destroy.mockClear()
  })
  afterEach(() => {
    // @ts-expect-error allow cleanup
    delete window.matchMedia
  })

  it('initialises Typed.js with the word list when motion is allowed', () => {
    setReducedMotion(false)
    const wrapper = mount(harness(['one', 'two']))
    expect(construct).toHaveBeenCalledOnce()
    expect(construct.mock.calls[0][1]).toMatchObject({ strings: ['one', 'two'] })
    wrapper.unmount()
    expect(destroy).toHaveBeenCalledOnce()
  })

  it('renders the first word statically and skips Typed under reduced motion', () => {
    setReducedMotion(true)
    const wrapper = mount(harness(['hello', 'world']))
    expect(construct).not.toHaveBeenCalled()
    expect(wrapper.text()).toBe('hello')
  })
})
