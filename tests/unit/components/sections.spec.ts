import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import WorkSection from '@/components/WorkSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { useContent } from '@/composables/useContent'

const content = useContent()

// jsdom can't load FontAwesome's external script; matchMedia is undefined.
vi.stubGlobal('matchMedia', undefined)

describe('ExperienceSection', () => {
  it('renders three experience areas labelled by its heading', () => {
    const wrapper = mount(ExperienceSection)
    expect(wrapper.get('section').attributes('aria-labelledby')).toBe('experience-heading')
    expect(wrapper.findAll('.experience__item')).toHaveLength(3)
    expect(wrapper.text()).toContain(content.lang.experience.research.heading)
  })
})

describe('SkillsSection', () => {
  it('renders a meter per skill from content', () => {
    const wrapper = mount(SkillsSection)
    expect(wrapper.findAll('[role="meter"]')).toHaveLength(content.skills.length)
  })
})

describe('WorkSection', () => {
  it('renders a card per project', () => {
    const wrapper = mount(WorkSection)
    expect(wrapper.findAll('.project')).toHaveLength(content.projects.length)
  })
})

describe('AboutSection', () => {
  it('renders the gravatar image with descriptive alt text', () => {
    const wrapper = mount(AboutSection)
    const img = wrapper.get('.about__blurb img')
    expect(img.attributes('src')).toContain('gravatar.com/avatar/')
    expect(img.attributes('alt')).toContain(content.site.title)
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(AboutSection)
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})

describe('SiteFooter', () => {
  it('renders safe, labelled social links', () => {
    const wrapper = mount(SiteFooter)
    const links = wrapper.findAll('.social-media a')
    expect(links).toHaveLength(content.resume.social.length)
    links.forEach((a) => {
      expect(a.attributes('rel')).toContain('noopener')
      expect(a.attributes('target')).toBe('_blank')
      expect(a.attributes('aria-label')).toContain('Find me on')
    })
  })
})
