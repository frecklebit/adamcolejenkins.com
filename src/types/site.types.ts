export interface SiteData {
  title: string
  headline: string
  logo: string
  description: string
  keywords: string
}

export interface SocialLink {
  outlet: string
  username: string
  url: string
}

export interface ContactInfo {
  call: string
  email: string
  web: string
}

export interface ExperienceItem {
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

export interface SkillItem {
  label: string
  level: number
}

export interface ResumeData {
  name: string
  blurb: string
  contact: ContactInfo
  social: SocialLink[]
  experience: ExperienceItem[]
  education: Education[]
  skills: SkillItem[]
  hobbies: string
}

export interface HeroContent {
  intro: string
  words: string[]
  for_hire: string
  more: string
}

export interface ExperienceContent {
  heading: string
  blurb: string
  icon: string
}

export interface LangData {
  hero: HeroContent
  experience: {
    heading: string
    subheading: string
    research: ExperienceContent
    interface: ExperienceContent
    code: ExperienceContent
  }
  skills: {
    heading: string
    subheading: string
  }
  projects: {
    heading: string
    subheading: string
    visit: string
  }
  about: {
    heading: string
    subheading: string
    hello: string
    education: string
    hobbies: string
    memphis: string
  }
  action: {
    heading: string
    subheading: string
    button: string
  }
  footer: {
    copyright: string
  }
}
