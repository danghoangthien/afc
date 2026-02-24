export interface HealthRecord {
  id: string
  type: 'meal' | 'exercise' | 'diary'
  title: string
  description?: string
  imageUrl?: string
  date: Date
  tags?: string[]
}

export interface Column {
  id: string
  title: string
  description: string
  imageUrl: string
  date: Date
  tags: string[]
}

export interface Recommendation {
  id: string
  title: string
  description: string
  imageUrl: string
  link?: string
}

