'use client'

import { useEffect, useRef, useState } from 'react'
import { BRAND, VSL } from '@/lib/clubpericia'

type Mode = 'silent' | 'still' | 'sound'

// The VSL moves by itself, silent, and a click anywhere on it goes back to the first second with sound (Yaiza,
// 27/12/2026, after seeing Hormozi's). A big pulsing card says so, and the subtitles stay on with and without sound. We
// draw them because the browser's own are tiny on a phone; in full screen, where ours can't be seen, the browser's take
// over. If the browser refuses to start it (iPhone in low power mode) or the person asked for less motion,
// the poster stays and the same button plays it. Which edition's video plays is set in lib/clubpericia.ts.
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [mode, setMode] = useState<Mode>('silent')
  const [line, setLine] = useState('')
  // Safari jumps to the first frame, holds it for some 0.4 s and only then runs, which looks like starting twice
  // (measured 27/12/2026). A dark cover hides that and opens once the picture is really moving.
  const [covered, setCovered] = useState(false)

  useEffect(() => {
    const v = ref.current
    const track = v?.textTracks[0]
    if (!v || !track) return
    // «hidden» = loaded and timed, but not drawn by the browser.
    track.mode = 'hidden'
    const show = () => setLine(track.mode === 'hidden' ? ((track.activeCues?.[0] as VTTCue | undefined)?.text.replace('\n', ' ') ?? '') : '')
    const full = () => { track.mode = document.fullscreenElement ? 'showing' : 'hidden' }
    const enter = () => { track.mode = 'showing' }
    const leave = () => { track.mode = 'hidden' }
    track.addEventListener('cuechange', show)
    v.textTracks.addEventListener('change', show)
    document.addEventListener('fullscreenchange', full)
    v.addEventListener('webkitbeginfullscreen', enter)
    v.addEventListener('webkitendfullscreen', leave)
    return () => {
      track.removeEventListener('cuechange', show)
      v.textTracks.removeEventListener('change', show)
      document.removeEventListener('fullscreenchange', full)
      v.removeEventListener('webkitbeginfullscreen', enter)
      v.removeEventListener('webkitendfullscreen', leave)
    }
  }, [])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMode('still')
      return
    }
    v.muted = true
    v.play().catch((e: DOMException) => {
      if (e.name === 'NotAllowedError') setMode('still')
    })
  }, [])

  function withSound() {
    const v = ref.current
    if (!v) return
    let done = false
    const open = () => {
      if (done) return
      done = true
      setCovered(false)
    }
    // Paused first, so nothing is heard from where the silent video was. All inside the tap: iPhones require it.
    v.pause()
    v.currentTime = 0
    v.muted = false
    setCovered(true)
    setMode('sound')
    v.play().catch(open)
    v.focus()
    if ('requestVideoFrameCallback' in v) {
      const frame = (_: number, m: { mediaTime: number }) => {
        if (done) return
        if (!v.seeking && m.mediaTime > 0.03 && m.mediaTime < 3) open()
        else v.requestVideoFrameCallback(frame)
      }
      v.requestVideoFrameCallback(frame)
    }
    // Whatever happens, never leave the video hidden.
    setTimeout(open, 'requestVideoFrameCallback' in v ? 2500 : 600)
  }

  const label = mode === 'still' ? 'Ver el vídeo' : 'Pulsa para oírlo'

  return (
    <div className="relative w-full aspect-[8/5] lg:aspect-auto lg:h-full rounded-[12px] overflow-hidden bg-black">
      <video
        ref={ref}
        src={VSL.src}
        poster={VSL.poster}
        width={1152}
        height={720}
        muted
        loop={mode !== 'sound'}
        playsInline
        preload="metadata"
        controls={mode === 'sound'}
        aria-label="Vídeo: Yaiza explica el Club Pericia"
        className="block w-full h-full lg:absolute lg:inset-0 object-cover"
      >
        <track kind="captions" src={VSL.captions} srcLang="es" label="Español" />
      </video>
      {mode !== 'sound' && (
        <button type="button" onClick={withSound} aria-label={mode === 'still' ? label : 'Activar el sonido del vídeo'} className="absolute inset-0 w-full h-full cursor-pointer flex items-center justify-center pb-10 sm:pb-12">
          <span
            className="vsl-pulse grid justify-items-center gap-1.5 sm:gap-3 rounded-[14px] border-2 px-5 py-3 sm:px-9 sm:py-7 text-center font-extrabold text-[0.95rem] sm:text-[1.25rem] leading-[1.3]"
            style={{ background: 'rgba(160, 75, 45, 0.86)', borderColor: BRAND.cream, color: BRAND.cream }}
          >
            {mode === 'still' ? (
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-9 h-9 sm:w-14 sm:h-14">
                <path d="M7 4.5v15l12.5-7.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-9 h-9 sm:w-14 sm:h-14">
                <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
                <path className="vsl-wave" d="M15 9a4 4 0 0 1 0 6" />
                <path className="vsl-wave vsl-wave-2" d="M18 6a8.5 8.5 0 0 1 0 12" />
              </svg>
            )}
            <span>
              {mode === 'silent' && <span className="block">El vídeo ya ha empezado</span>}
              {label}
            </span>
          </span>
        </button>
      )}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity ${covered ? 'opacity-100 duration-75' : 'opacity-0 duration-300'}`}
        style={{ background: BRAND.night }}
        aria-hidden="true"
      />
      {line && !covered && (
        <span className={`pointer-events-none absolute inset-x-0 flex justify-center px-3 ${mode === 'sound' ? 'bottom-14 sm:bottom-20' : 'bottom-2 sm:bottom-4'}`} aria-hidden="true">
          <span className="rounded px-2 py-1 text-center text-balance text-[0.85rem] sm:text-[1.1rem] font-bold leading-[1.3] text-white bg-black/75">{line}</span>
        </span>
      )}
    </div>
  )
}
