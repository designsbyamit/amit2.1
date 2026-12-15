'use client'

import dynamic from 'next/dynamic'

// The deck registers web components, so it only runs in the browser
const SessionDeck = dynamic(() => import('./deck-app'), { ssr: false })

export function DeckLoader() {
  return <SessionDeck />
}
