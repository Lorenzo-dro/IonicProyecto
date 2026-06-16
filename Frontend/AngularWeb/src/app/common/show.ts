export interface ApiTvShows {
  status: string
  data: TvShow[]
}

export interface ApiTvShow {
  status: string
  data: TvShow
}

export interface ApiTvCategories {
  status: string
  data: Category[]
}

export interface ApiResponse {
  status: string
  message: string
}

export interface TvShow {
  _id: string
  posters: string[]
  title: string
  categories: Category[]
  episodes: number
  year: number
  plot: string
}

export interface Category {
  _id: string
  name: string
  img: string
}
