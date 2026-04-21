import { create } from 'zustand'

import allOfUsAreDead from '/src/assets/allofusaredead.png'
import bigHero6 from '/src/assets/bighero6.png'
import dilanVideo from '/src/assets/dilan.mp4'
import dutyAfterSchool from '/src/assets/dutyafterschool.png'
import interstellarVideo from '/src/assets/interstellar.mp4'
import jurassicWorld from '/src/assets/jurassicworld.png'
import littleMermaid from '/src/assets/littlemermaid.png'
import missing from '/src/assets/missing.png'
import quantumania from '/src/assets/quantumania.png'
import sonic2TheHedgehog from '/src/assets/sonic2thehedgehog.png'
import squidVideo from '/src/assets/squid.mp4'
import suzume from '/src/assets/suzume.png'
import theTomorrowWar from '/src/assets/thetomorrowwar.png'
import top4 from '/src/assets/top4.png'
import top5 from '/src/assets/top5.png'
import trend3 from '/src/assets/trend3.png'
import trend4 from '/src/assets/trend4.png'
import trend5 from '/src/assets/trend5.png'

import type { HeroMovie, ImageMovie } from '../types/movie'

interface MovieStoreState {
  heroMovies: HeroMovie[]
  movies: ImageMovie[]
  topMovies: ImageMovie[]
  trendingMovies: ImageMovie[]
  activeMovieIndex: number
  showPreviousMovie: () => void
  showNextMovie: () => void
}

const localMovies: ImageMovie[] = [
  { src: littleMermaid, alt: 'The Little Mermaid' },
  { src: dutyAfterSchool, alt: 'Duty After School' },
  { src: bigHero6, alt: 'Big Hero 6' },
  { src: allOfUsAreDead, alt: 'All of Us Are Dead' },
  { src: missing, alt: 'Missing' },
]

const heroMovies: HeroMovie[] = [
  {
    title: 'Squid Game',
    description:
      'Ratusan pemain yang kekurangan uang menerima undangan aneh untuk bersaing dalam permainan anak-anak. Di dalam, hadiah yang menggoda menunggu dengan taruhan tinggi yang mematikan: game bertahan hidup yang memiliki hadiah 45,6 miliar won yang dipertaruhkan.',
    ageRating: '18+',
    video: squidVideo,
  },
  {
    title: 'Interstellar',
    description:
      'Sekelompok penjelajah melakukan perjalanan menembus wormhole di luar angkasa demi mencari rumah baru bagi umat manusia, saat waktu, cinta, dan pengorbanan diuji di sepanjang misi mereka.',
    ageRating: '13+',
    video: interstellarVideo,
  },
  {
    title: 'Dilan 1990',
    description:
      'Milea, siswi pindahan dari Jakarta, bertemu Dilan yang unik, percaya diri, dan penuh kejutan. Kedekatan mereka tumbuh menjadi kisah cinta remaja yang manis sekaligus rumit.',
    ageRating: '13+',
    video: dilanVideo,
  },
]

export const useMovieStore = create<MovieStoreState>((set) => ({
  heroMovies,
  movies: localMovies,
  topMovies: [
    { src: suzume, alt: 'Suzume' },
    { src: jurassicWorld, alt: 'Jurassic World' },
    { src: sonic2TheHedgehog, alt: 'Sonic the Hedgehog 2' },
    { src: top4, alt: 'Avatar 4' },
    { src: top5, alt: 'Avatar 5' },
  ],
  trendingMovies: [
    { src: theTomorrowWar, alt: 'The Tomorrow War' },
    { src: quantumania, alt: 'Ant-Man and the Wasp: Quantumania' },
    { src: trend3, alt: 'Trending 3' },
    { src: trend4, alt: 'Trending 4' },
    { src: trend5, alt: 'Trending 5' },
  ],
  activeMovieIndex: 0,
  showPreviousMovie: () => {
    set((state) => ({
      activeMovieIndex:
        state.activeMovieIndex === 0
          ? state.heroMovies.length - 1
          : state.activeMovieIndex - 1,
    }))
  },
  showNextMovie: () => {
    set((state) => ({
      activeMovieIndex:
        state.activeMovieIndex === state.heroMovies.length - 1
          ? 0
          : state.activeMovieIndex + 1,
    }))
  },
}))
