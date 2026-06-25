import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ResumeSheet from '@/components/ResumeSheet.vue'
import { useContent } from '@/composables/useContent'

const { resume } = useContent()

describe('ResumeSheet', () => {
  it('renders the name into a heading carrying the provided titleId', () => {
    const wrapper = mount(ResumeSheet, { props: { titleId: 'resume-title' } })
    const title = wrapper.get('#resume-title')
    expect(title.element.tagName).toBe('H2')
    expect(title.text()).toBe(resume.name)
  })

  it('lists every job, capitalised contact label, and skill dot meter', () => {
    const wrapper = mount(ResumeSheet)
    expect(wrapper.findAll('.resume__experience__item')).toHaveLength(resume.experience.length)
    expect(wrapper.findAll('.resume__about__skills [role="meter"]')).toHaveLength(
      resume.skills.length,
    )
    // contact keys are capitalised (call -> Call)
    expect(wrapper.text()).toContain('Call')
  })
})
