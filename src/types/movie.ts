export interface ImageMovie {
  id?: string
  src: string
  alt: string
}

export interface HeroMovie {
  title: string
  description: string
  ageRating: string
  video: string
}

export interface MovieApiRecord {
  id: string
  title: string
  image: string
  category: string
  rating?: number
}

export interface ViewMovie {
  id: string
  title: string
  category: string
  src: string
  alt: string
  rating?: number
}
