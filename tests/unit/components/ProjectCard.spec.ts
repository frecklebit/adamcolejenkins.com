import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectCard from '@/components/ProjectCard.vue'
import type { Project } from '@/types/content'

const base: Project = {
  title: 'Demo',
  description: 'A demo project',
  thumbnail: 'thumb-demo',
  tags: 'UI/UX',
}

describe('ProjectCard', () => {
  it('renders title, tags, description and a 2x thumbnail', () => {
    const wrapper = mount(ProjectCard, { props: { project: base } })
    expect(wrapper.get('h3').text()).toBe('Demo')
    const img = wrapper.get('.project__thumbnail img')
    expect(img.attributes('src')).toBe('/assets/img/thumb-demo.png')
    expect(img.attributes('srcset')).toBe('/assets/img/thumb-demo@2x.png 2x')
    expect(img.attributes('alt')).toBe('Demo Showcase')
  })

  it('shows a safe external website link only when provided', () => {
    const without = mount(ProjectCard, { props: { project: base } })
    expect(without.find('a.button').exists()).toBe(false)

    const withSite = mount(ProjectCard, {
      props: { project: { ...base, website: 'https://demo.test' } },
    })
    const link = withSite.get('a.button')
    expect(link.attributes('href')).toBe('https://demo.test')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toContain('noopener')
  })

  it('renders testimonials when present', () => {
    const wrapper = mount(ProjectCard, {
      props: {
        project: {
          ...base,
          testimonials: [{ quote: 'q', cite: 'c', thumbnail: 'assets/img/t.jpg' }],
        },
      },
    })
    expect(wrapper.findAll('.project__testimonial')).toHaveLength(1)
  })
})
