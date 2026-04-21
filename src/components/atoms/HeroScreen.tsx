import { useEffect, useRef } from 'react'

import MuteButton from '/src/components/atoms/MuteButton'
import { useMovieStore } from '/src/stores/movieStore'
import '/src/style.css'

interface HeroScreenProps {
  isMuted: boolean
  toggleMute: () => void
}

const HeroScreen = ({ isMuted, toggleMute }: HeroScreenProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const heroMovies = useMovieStore((state) => state.heroMovies)
  const activeMovieIndex = useMovieStore((state) => state.activeMovieIndex)
  const showPreviousMovie = useMovieStore((state) => state.showPreviousMovie)
  const showNextMovie = useMovieStore((state) => state.showNextMovie)
  const activeMovie = heroMovies[activeMovieIndex]

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load()
      void videoRef.current.play().catch(() => {})
    }
  }, [activeMovieIndex])

  return (
    <section className="hero">
      <div className="hero-content">
        <video ref={videoRef} autoPlay muted={isMuted} loop id="hero-video">
          <source src={activeMovie.video} type="video/mp4" />
        </video>
      </div>
      <div className="hero-screen"></div>
      <button className="hero-nav hero-nav-left" type="button" onClick={showPreviousMovie} aria-label="Movie sebelumnya">
        &#8249;
      </button>
      <button className="hero-nav hero-nav-right" type="button" onClick={showNextMovie} aria-label="Movie berikutnya">
        &#8250;
      </button>
      <div className="hero-text">
        <h1>{activeMovie.title}</h1>
        <p>{activeMovie.description}</p>
        <div className="button-hero">
          <button className="hero-button" type="button">Mulai</button>
          <button className="hero-more" type="button">Info Selengkapnya</button>
          <p className="umur">{activeMovie.ageRating}</p>
          <MuteButton isMuted={isMuted} toggleMute={toggleMute} />
        </div>
      </div>
    </section>
  )
}

export default HeroScreen
