import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Testimonial from '@/components/Testimonial.vue'

const base = { quote: 'Great work', cite: 'Jane Doe', thumbnail: 'assets/img/jane.jpg' }

describe('Testimonial', () => {
  it('renders the quote and citation with the thumbnail alt set to the cite', () => {
    const wrapper = mount(Testimonial, { props: { testimonial: base } })
    expect(wrapper.get('.testimonial__quote').text()).toContain('Great work')
    const img = wrapper.get('img')
    expect(img.attributes('alt')).toBe('Jane Doe')
    expect(img.attributes('src')).toBe('/assets/img/jane.jpg')
  })

  it('keeps absolute URLs untouched', () => {
    const wrapper = mount(Testimonial, {
      props: { testimonial: { ...base, thumbnail: 'https://x.test/a.jpg' } },
    })
    expect(wrapper.get('img').attributes('src')).toBe('https://x.test/a.jpg')
  })
})
