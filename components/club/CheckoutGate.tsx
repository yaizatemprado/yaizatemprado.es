'use client'

import { useEffect, useRef, useState } from 'react'
import { BRAND, CHECKOUT_FORM_ACTION, CHECKOUT_URL, club } from '@/lib/clubpericia'

type Umami = { track: (event: string, data?: Record<string, string>) => void }

const umami = () => (window as unknown as { umami?: Umami }).umami
const kept = (key: string) => {
  try {
    return sessionStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}
const origin = () => kept('origen')
// Circle reads the channel from the utm_ marks on its own checkout link (Analíticas → Atribución).
const checkoutHref = () => (kept('utm') ? `${CHECKOUT_URL}?${kept('utm')}` : CHECKOUT_URL)

// Asks for the email between «Quiero entrar» and the Circle checkout, so whoever stops halfway can be written to.
// The buttons stay plain links to the checkout: without JavaScript they still work.
// While CHECKOUT_FORM_ACTION is empty there is no email step: it only adds the origin of the visit to the checkout links.
export default function CheckoutGate() {
  const ref = useRef<HTMLDialogElement>(null)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    document.querySelectorAll<HTMLAnchorElement>(`a[href^="${CHECKOUT_URL}"]`).forEach((a) => { a.href = checkoutHref() })
    if (!CHECKOUT_FORM_ACTION) return
    const open = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      const link = (e.target as Element | null)?.closest?.(`a[href^="${CHECKOUT_URL}"]`)
      if (!link || link.closest('dialog') || !ref.current) return
      e.preventDefault()
      ref.current.showModal()
    }
    // Coming back from Circle with the browser's back button restores the page as it was left.
    const reset = () => setSending(false)
    document.addEventListener('click', open)
    window.addEventListener('pageshow', reset)
    return () => {
      document.removeEventListener('click', open)
      window.removeEventListener('pageshow', reset)
    }
  }, [])

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setSending(true)
    umami()?.track('email-antes-de-pagar', { origen: origin() || 'sin marca' })
    if (CHECKOUT_FORM_ACTION) {
      data.append('fields[origen]', origin())
      // A slow or failed Kit must never keep anyone from paying.
      await Promise.race([
        fetch(CHECKOUT_FORM_ACTION, { method: 'POST', body: data, mode: 'no-cors', keepalive: true }).catch(() => {}),
        new Promise((r) => setTimeout(r, 2000)),
      ])
    }
    window.location.href = checkoutHref()
  }

  if (!CHECKOUT_FORM_ACTION) return null

  return (
    <dialog
      ref={ref}
      aria-labelledby="gate-title"
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-auto w-[calc(100%-2.5rem)] max-w-[460px] rounded-[20px] p-0 font-sans backdrop:bg-black/60"
      style={{ background: BRAND.cream, color: BRAND.night }}
    >
      <form onSubmit={submit} className="grid gap-4 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="gate-title" className="m-0 font-extrabold text-[1.35rem] leading-[1.25]">{club.gate.heading}</h2>
          <button type="button" onClick={() => ref.current?.close()} className="shrink-0 text-[0.9rem] underline py-1">{club.gate.close}</button>
        </div>
        <label htmlFor="gate-email" className="sr-only">Email</label>
        <input
          id="gate-email"
          type="email"
          name="email_address"
          required
          autoFocus
          autoComplete="email"
          placeholder={club.waitlistPlaceholder}
          className="w-full px-5 py-3 rounded-full text-[1rem] outline-none border bg-white focus:ring-2"
          style={{ borderColor: '#EADFD8' }}
        />
        <button type="submit" disabled={sending} className="btn-primary w-full">{sending ? club.gate.sending : club.gate.submit}</button>
        <p className="m-0 text-slate text-[0.8rem] leading-[1.5]">{club.gate.note}</p>
        <a href={CHECKOUT_URL} onClick={() => umami()?.track('directa-al-pago')} className="justify-self-center text-[0.85rem] underline text-slate">{club.gate.skip}</a>
      </form>
    </dialog>
  )
}
