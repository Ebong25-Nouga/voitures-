import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

/* Film de motion design (réalisé avec Remotion, voir le dossier /video du README).
   Lecture automatique sans son, uniquement quand il est visible. */
export default function Film() {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [userPaused, setUserPaused] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.35 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [userPaused])

  const toggle = () => {
    const v = ref.current
    if (v.paused) {
      setUserPaused(false)
      v.play().catch(() => {})
    } else {
      setUserPaused(true)
      v.pause()
    }
  }

  return (
    <section className="film" aria-labelledby="film-title">
      <div className="wrap">
        <div className="section-head section-head-row">
          <h2 id="film-title" className="h2">Sanaga en 15 secondes</h2>
          <p className="lead">Toute la flotte, la livraison et le service chauffeur, en un coup d’œil.</p>
        </div>
        <div className="film-frame">
          <video
            ref={ref}
            src="/video/sanaga-film.mp4"
            poster="/video/sanaga-poster.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label="Film de présentation de Sanaga Location, sans son"
          />
          <button className="film-btn" onClick={toggle} aria-label={playing ? 'Mettre le film en pause' : 'Lire le film'}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
        </div>
      </div>
    </section>
  )
}
