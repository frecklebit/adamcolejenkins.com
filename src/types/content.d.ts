// Shapes for the YAML content files in src/data. These mirror the existing
// data files so components get type-safe access via useContent().

export interface Site {
  title: string
  headline: string
  logo: string
  description: string
  keywords: string
}

export interface Contact {
  call: string
  email: string
  web: string
}

export interface SocialLink {
  outlet: string
  username: string
  url: string
}

export interface ResumeJob {
  company: string
  title: string
  date: string
  duties: string[]
}

export interface Education {
  school: string
  degree: string
  year: number
}

export interface ResumeSkill {
  label: string
  level: number
}

export interface Resume {
  name: string
  blurb: string
  contact: Contact
  social: SocialLink[]
  experience: ResumeJob[]
  education: Education[]
  skills: ResumeSkill[]
  hobbies: string
}

export interface Skill {
  id: string
  label: string
  tags: string
  color: string
  level: number
}

export interface Testimonial {
  quote: string
  cite: string
  thumbnail: string
}

export interface Project {
  title: string
  description: string
  website?: string
  thumbnail: string
  tags: string
  testimonials?: Testimonial[]
}

export interface ExperienceArea {
  heading: string
  icon: string
  blurb: string
}

export interface Lang {
  hero: { intro: string; words: string[]; for_hire: string; more: string }
  experience: {
    heading: string
    subheading: string
    research: ExperienceArea
    interface: ExperienceArea
    code: ExperienceArea
  }
  skills: { heading: string; subheading: string }
  projects: { heading: string; subheading: string; visit: string }
  about: {
    heading: string
    subheading: string
    hello: string
    education: string
    hobbies: string
    memphis: string
  }
  action: { heading: string; subheading: string; button: string }
  footer: { copyright: string }
}

// Typed module declarations for the YAML imports (parsed by @rollup/plugin-yaml).
declare module '@/data/site.yml' {
  const value: Site
  export default value
}
declare module '@/data/resume.yml' {
  const value: Resume
  export default value
}
declare module '@/data/skills.yml' {
  const value: Skill[]
  export default value
}
declare module '@/data/projects.yml' {
  const value: Project[]
  export default value
}
declare module '@/data/lang.yml' {
  const value: Lang
  export default value
}
