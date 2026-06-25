import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '@/App.vue'

describe('App shell', () => {
  it('renders a skip link and main content landmark', () => {
    const wrapper = mount(App)
    expect(wrapper.find('a.skip-link').exists()).toBe(true)
    expect(wrapper.find('main#content').exists()).toBe(true)
  })
})
