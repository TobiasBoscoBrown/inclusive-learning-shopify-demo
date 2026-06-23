export type Level = 'Foundational' | 'Intermediate' | 'Advanced'

export type Topic =
  | 'Accessibility'
  | 'Inclusive Leadership'
  | 'Neurodiversity'
  | 'Anti-Bias'
  | 'Communication'

export type Format = 'Self-paced' | 'Live cohort' | 'Team workshop'

export interface Module {
  title: string
  lessons: string[]
  minutes: number
}

export interface Review {
  name: string
  role: string
  rating: number
  date: string
  body: string
}

export interface Course {
  slug: string
  title: string
  tagline: string
  level: Level
  topic: Topic
  format: Format
  price: number
  compareAt?: number
  rating: number
  reviewCount: number
  durationHours: number
  learnerCount: number
  certificate: boolean
  cpdPoints: number
  heroAlt: string
  accent: 'clay' | 'teal'
  summary: string
  outcomes: string[]
  includes: string[]
  audience: string
  instructor: { name: string; title: string; bio: string }
  modules: Module[]
  reviews: Review[]
  related: string[]
}
