import { useState } from 'react'
import videoHero1 from '../assets/video-hero.mp4'
import videoHero2 from '../assets/video-hero-2.mp4'

const videos = [videoHero1, videoHero2]

function Hero() {
  const [currentVideo, setCurrentVideo] = useState(0)

  function handleVideoEnd() {
    setCurrentVideo((prev) => (prev + 1) % videos.length)
  }

  return (
    <section className="hero-clean" id="inicio">
      <video
        key={currentVideo}
        className="hero-bg-video"
        src={videos[currentVideo]}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
      />

      <div className="hero-overlay"></div>

      <div className="container hero-clean-content reveal active">

        <span className="hero-badge">
          BRANDING · AUDIOVISUAL · PERFORMANCE
        </span>

        <h1 className="hero-title">
          Transformamos marcas em experiências que geram resultado.
        </h1>

        <p className="hero-description">
          Audiovisual, branding e performance conectados para criar presença digital.
        </p>

        <div className="hero-actions">
          <a
            href="#servicos"
            className="hero-btn-primary"
          >
            Ver serviços
          </a>
        </div>

      </div>
    </section>
  )
}

export default Hero