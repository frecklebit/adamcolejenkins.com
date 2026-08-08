import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SkillMeter from '@/components/SkillMeter.vue'

describe('SkillMeter', () => {
  it('exposes the value via role=meter aria attributes', () => {
    const wrapper = mount(SkillMeter, {
      props: { label: 'Front-end', value: 95, tags: 'HTML, CSS', color: '#87a1b5' },
    })
    const meter = wrapper.get('[role="meter"]')
    expect(meter.attributes('aria-valuenow')).toBe('95')
    expect(meter.attributes('aria-valuemin')).toBe('0')
    expect(meter.attributes('aria-valuemax')).toBe('100')
    expect(meter.attributes('aria-label')).toContain('95%')
  })

  it('renders the label, tags, and a coloured fill sized to the value', () => {
    const wrapper = mount(SkillMeter, {
      props: { label: 'Back-end', value: 50, color: 'rgb(115, 89, 80)' },
    })
    expect(wrapper.get('.skill__name').text()).toBe('Back-end')
    const fill = wrapper.get('.meter__fill')
    expect(fill.attributes('style')).toContain('width: 50%')
    expect(fill.attributes('style')).toContain('rgb(115, 89, 80)')
  })
})
