import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SkillDots from '@/components/SkillDots.vue'

describe('SkillDots', () => {
  it('fills dots up to the level out of max', () => {
    const wrapper = mount(SkillDots, { props: { label: 'PHP', level: 3, max: 5 } })
    expect(wrapper.findAll('.dots__dot')).toHaveLength(5)
    expect(wrapper.findAll('.dots__dot--filled')).toHaveLength(3)
    expect(wrapper.findAll('.dots__dot--empty')).toHaveLength(2)
  })

  it('describes the value to assistive tech', () => {
    const wrapper = mount(SkillDots, { props: { label: 'SQL', level: 2 } })
    const meter = wrapper.get('[role="meter"]')
    expect(meter.attributes('aria-valuenow')).toBe('2')
    expect(meter.attributes('aria-valuemax')).toBe('5')
    expect(meter.attributes('aria-label')).toBe('SQL: 2 out of 5')
  })
})
