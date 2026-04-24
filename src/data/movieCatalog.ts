const movieAssetModules = import.meta.glob<string>('/src/assets/*.png', {
  eager: true,
  import: 'default',
})

const favoriteAssetNames = [
  'littlemermaid.png',
  'dutyafterschool.png',
  'bighero6.png',
  'allofusaredead.png',
  'missing.png',
  'suzume.png',
  'jurassicworld.png',
  'sonic2thehedgehog.png',
  'thetomorrowwar.png',
  'quantumania.png',
] as const

const titleByAssetName: Record<string, string> = {
  'littlemermaid.png': 'The Little Mermaid',
  'dutyafterschool.png': 'Duty After School',
  'bighero6.png': 'Big Hero 6',
  'allofusaredead.png': 'All of Us Are Dead',
  'missing.png': 'Missing',
  'suzume.png': 'Suzume',
  'jurassicworld.png': 'Jurassic World',
  'sonic2thehedgehog.png': 'Sonic the Hedgehog 2',
  'thetomorrowwar.png': 'The Tomorrow War',
  'quantumania.png': 'Ant-Man and the Wasp: Quantumania',
}

const formatTitle = (path: string): string => {
  const fileName = path.split('/').pop()?.replace('.png', '') ?? ''

  return fileName
    .replace(/\d+/g, ' $&')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .trim()
}

export const availableMovies = favoriteAssetNames
  .map((assetName) => `/src/assets/${assetName}`)
  .filter((path) => Boolean(movieAssetModules[path]))
  .map((path) => {
    const assetName = path.split('/').pop() ?? ''
    const title = titleByAssetName[assetName] || formatTitle(path)

    return {
      assetName,
      path,
      title,
      src: movieAssetModules[path],
      alt: title,
    }
  })

const imageUrlByAssetName = availableMovies.reduce<Record<string, string>>((map, movie) => {
  map[movie.assetName] = movie.src
  return map
}, {})

export const resolveMovieImage = (image: string): string => {
  if (!image) {
    return ''
  }

  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image
  }

  const assetName = image.split('/').pop() ?? image

  return imageUrlByAssetName[assetName] || imageUrlByAssetName[image] || image
}
