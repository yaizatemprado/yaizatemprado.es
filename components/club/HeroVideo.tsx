'use client'

import { useEffect, useRef, useState } from 'react'
import { BRAND, VSL } from '@/lib/clubpericia'

type Mode = 'silent' | 'blocked' | 'sound'

// The VSL (22/12/2026) starts by itself (Yaiza). Browsers only allow that muted, so it starts silent with its
// subtitles on; clicking anywhere on it turns the sound on and goes back to the first second. If the browser
// refuses even that (iPhone in low power mode), the poster stays and the same button plays it.
// Which edition's video plays is set in lib/clubpericia.ts.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [mode, setMode] = useState<Mode>('silent')
  const [line, setLine] = useState('')

  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true
    // «hidden» loads the subtitles without the browser drawing them: its own are tiny on a phone, so we draw them.
    const track = v.textTracks[0]
    const show = () => setLine((track.activeCues?.[0] as VTTCue | undefined)?.text.replace('\n', ' ') ?? '')
    if (track) {
      track.mode = 'hidden'
      track.addEventListener('cuechange', show)
    }
    v.play().catch((e: DOMException) => {
      if (e.name === 'NotAllowedError') setMode('blocked')
    })
    return () => track?.removeEventListener('cuechange', show)
  }, [])

  function withSound() {
    const v = ref.current
    if (!v) return
    v.muted = false
    v.currentTime = 0
    if (v.textTracks[0]) v.textTracks[0].mode = 'disabled'
    setMode('sound')
    v.play().catch(() => {})
    v.focus()
  }

  const label = mode === 'blocked' ? 'Ver el vídeo' : 'Activar sonido'

  return (
    <div className="relative w-full rounded-[12px] overflow-hidden bg-black" style={{ aspectRatio: '8 / 5' }}>
      <video
        ref={ref}
        src={VSL.src}
        poster={VSL.poster}
        width={1152}
        height={720}
        muted
        playsInline
        preload="metadata"
        controls={mode === 'sound'}
        aria-label="Vídeo: Yaiza explica el Club Pericia"
        className="block w-full h-full"
      >
        <track kind="captions" src={VSL.captions} srcLang="es" label="Español" />
      </video>
      {mode !== 'sound' && (
        <button type="button" onClick={withSound} aria-label={label} className="absolute inset-0 w-full h-full cursor-pointer">
          <span
            className="absolute left-2 top-2 sm:left-3 sm:top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[0.75rem] sm:px-4 sm:py-2.5 sm:text-[0.9rem] font-bold leading-none shadow-lg"
            style={{ background: BRAND.terracotta, color: BRAND.cream }}
          >
            {mode === 'blocked' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l12.5-7.5z" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M11 5 6 9H2v6h4l5 4V5z" />
                <path d="m16 9 6 6M22 9l-6 6" />
              </svg>
            )}
            {label}
          </span>
          {mode === 'silent' && line && (
            <span className="absolute inset-x-0 bottom-2.5 sm:bottom-4 flex justify-center px-3" aria-hidden="true">
              <span className="rounded px-2 py-1 text-center text-balance text-[0.85rem] sm:text-[1.05rem] font-bold leading-[1.3] text-white bg-black/75">
                {line}
              </span>
            </span>
          )}
        </button>
      )}
    </div>
  )
}
