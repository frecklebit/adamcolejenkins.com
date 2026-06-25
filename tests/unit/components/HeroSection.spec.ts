import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import HeroSection from '@/components/HeroSection.vue'

// Avoid real Typed.js timers/animation in jsdom.
vi.mock('typed.js', () => ({ default: class {
  destroy() {}
} }))
vi.stubGlobal('matchMedia', undefined)

describe('HeroSection', () => {
  it('emits open-resume when the Resumé button is clicked', async () => {
    const wrapper = mount(HeroSection)
    await wrapper.get('button.button').trigger('click')
    expect(wrapper.emitted('open-resume')).toHaveLength(1)
  })

  it('renders a single h1 headline with the intro text', () => {
    const wrapper = mount(HeroSection)
    expect(wrapper.findAll('h1')).toHaveLength(1)
    expect(wrapper.get('.intro').text()).toContain("Hi, I'm Adam")
  })
})
