import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AppLogo from '@/components/AppLogo.vue'

describe('AppLogo', () => {
  it('renders an accessible labelled svg sized and coloured by props', () => {
    const wrapper = mount(AppLogo, { props: { size: 50, color: '#db8c6e', title: 'Logo' } })
    const svg = wrapper.get('svg')
    expect(svg.attributes('role')).toBe('img')
    expect(svg.attributes('aria-label')).toBe('Logo')
    expect(svg.attributes('width')).toBe('50')
    expect(svg.attributes('style')).toContain('color: rgb(219, 140, 110)')
  })
})
