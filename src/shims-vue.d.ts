declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, unknown>
  export default component
}

declare module '*.yml' {
  const data: unknown
  export default data
}

declare module 'typed.js' {
  export interface TypedOptions {
    strings?: string[]
    stringsElement?: HTMLElement | string | null
    typeSpeed?: number
    backDelay?: number
    loop?: boolean
    loopCount?: number
    showCursor?: boolean
    smartBackspace?: boolean
  }
  export default class Typed {
    constructor(element: string | Element, options: TypedOptions)
    destroy(): void
    reset(restart?: boolean): void
  }
}
