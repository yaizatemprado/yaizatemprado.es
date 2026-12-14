'use client'

import { useEffect } from 'react'

// GitHub Pages can't send a server-side 301, so redirects happen on the client.
// `keepQuery` carries over the query and the hash (utm_ marks, #services).
export function RootRedirect({ to, keepQuery = false }: { to: string; keepQuery?: boolean }) {
  useEffect(() => {
    const tail = keepQuery ? window.location.search + window.location.hash : ''
    window.location.replace(to + tail)
  }, [to, keepQuery])

  return null
}
