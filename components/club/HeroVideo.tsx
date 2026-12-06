'use client'

import { useRef, useState } from 'react'
import { BRAND } from '@/lib/clubpericia'

// The Club video in place of the hero photo. Browsers only autoplay muted, so it starts silent
// (the subtitles are burned in) and a button turns the sound on and restarts it from the top.
export default function HeroVideo({ fill = false }: { fill?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  function withSound() {
    const v = ref.current
    if (!v) return
    v.muted = false
    v.currentTime = 0
    void v.play()
    setMuted(false)
  }

  return (
    <div className={`relative w-full ${fill ? 'lg:absolute lg:inset-0' : ''}`}>
      <video
        ref={ref}
        src="/assets/club-pericia-video.mp4"
        poster="/assets/club-pericia-video-poster.jpg"
        width={720}
        height={800}
        autoPlay
        muted
        playsInline
        preload="metadata"
        controls={!muted}
        aria-label="Vídeo: Yaiza presenta el Club Pericia"
        className={`block w-full h-auto ${fill ? 'lg:h-full lg:object-cover' : ''}`}
      />
      {muted && (
        <button
          type="button"
          onClick={withSound}
          aria-label="Activar sonido"
          title="Activar sonido"
          className="absolute left-3 top-3 inline-flex items-center justify-center rounded-full w-10 h-10"
          style={{ background: BRAND.night, color: BRAND.cream }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5z" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M19 5a10 10 0 0 1 0 14" />
          </svg>
        </button>
      )}
    </div>
  )
}
