export interface Skill {
  id: string
  label: string
  tags: string
  color: string
  level: number
}

export interface Project {
  title: string
  description: string
  website: string
  thumbnail: string
  tags: string
  testimonials?: Testimonial[]
}

export interface Testimonial {
  quote: string
  cite: string
  thumbnail: string
}
