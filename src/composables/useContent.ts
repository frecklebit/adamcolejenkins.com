import site from '@/data/site.yml'
import resume from '@/data/resume.yml'
import skills from '@/data/skills.yml'
import projects from '@/data/projects.yml'
import lang from '@/data/lang.yml'
import type { Site, Resume, Skill, Project, Lang } from '@/types/content'

export interface Content {
  site: Site
  resume: Resume
  skills: Skill[]
  projects: Project[]
  lang: Lang
}

// Single seam for content access. Components consume this rather than importing
// the YAML directly, which keeps tests easy to stub.
export function useContent(): Content {
  return { site, resume, skills, projects, lang }
}
