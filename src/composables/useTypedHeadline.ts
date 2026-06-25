import { onBeforeUnmount, onMounted, type Ref } from 'vue'
import Typed from 'typed.js'

export interface TypedHeadlineOptions {
  typeSpeed?: number
  backDelay?: number
  loop?: boolean
  loopCount?: number
}

const DEFAULTS: Required<TypedHeadlineOptions> = {
  typeSpeed: 50,
  backDelay: 700,
  loop: true,
  loopCount: 10,
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Drive the animated headline with Typed.js. Replaces the old jQuery
 * startTypedHeadline(). Honours prefers-reduced-motion by rendering the first
 * word statically instead of animating. SSR-safe: only runs on the client.
 */
export function useTypedHeadline(
  target: Ref<HTMLElement | null>,
  words: string[],
  options: TypedHeadlineOptions = {},
) {
  let instance: Typed | null = null

  onMounted(() => {
    const el = target.value
    if (!el || words.length === 0) return

    if (prefersReducedMotion()) {
      el.textContent = words[0]
      return
    }

    instance = new Typed(el, {
      strings: words,
      smartBackspace: true,
      showCursor: true,
      ...DEFAULTS,
      ...options,
    })
  })

  onBeforeUnmount(() => {
    instance?.destroy()
    instance = null
  })
}
