import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import HeadingGroup from '@/components/HeadingGroup.vue'

describe('HeadingGroup', () => {
  it('renders the h2 with an id and an optional subheader', () => {
    const wrapper = mount(HeadingGroup, {
      props: { id: 'x-heading', h2: 'Title', h3: 'Subtitle' },
    })
    const h2 = wrapper.get('h2')
    expect(h2.attributes('id')).toBe('x-heading')
    expect(h2.text()).toBe('Title')
    expect(wrapper.get('.subheader').text()).toBe('Subtitle')
  })

  it('omits the subheader when no h3 is provided', () => {
    const wrapper = mount(HeadingGroup, { props: { id: 'y', h2: 'Only' } })
    expect(wrapper.find('.subheader').exists()).toBe(false)
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(HeadingGroup, { props: { id: 'z', h2: 'A', h3: 'B' } })
    // `region` is a page-level rule (content must sit in a landmark); not
    // meaningful for an isolated component fragment.
    expect(await axe(wrapper.element, { rules: { region: { enabled: false } } })).toHaveNoViolations()
  })
})
