import '/src/style.css';
import { useEffect, useRef, useState } from 'react';
import MuteButton from '/src/components/atoms/MuteButton';
import squidVideo from '/src/assets/squid.mp4';
import interstellarVideo from '/src/assets/interstellar.mp4';
import dilanVideo from '/src/assets/dilan.mp4';

const movies = [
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
];

const HeroScreen = ({ isMuted, toggleMute }) => {
  const [activeMovieIndex, setActiveMovieIndex] = useState(0);
  const videoRef = useRef(null);
  const activeMovie = movies[activeMovieIndex];

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [activeMovieIndex]);

  const showPreviousMovie = () => {
    setActiveMovieIndex((prev) => (prev === 0 ? movies.length - 1 : prev - 1));
  };

  const showNextMovie = () => {
    setActiveMovieIndex((prev) => (prev === movies.length - 1 ? 0 : prev + 1));
  };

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
          <button className="hero-button">Mulai</button>
          <button className="hero-more">Info Selengkapnya</button>
          <p className="umur">{activeMovie.ageRating}</p>
          <MuteButton isMuted={isMuted} toggleMute={toggleMute} />
        </div>
      </div>
    </section>
  );
};

export default HeroScreen;
