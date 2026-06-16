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
  data: Categories[]
}

export interface TvShow {
  _id: string
  posters: string[]
  title: string
  categories: Categories[]
  episodes: number
  year: number
  plot: string
}

export interface Categories {
  _id: string
  name: string
  img: string
}
