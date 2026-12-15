import type { Metadata } from 'next'
import { DeckLoader } from '@/components/session-deck/deck-loader'
import './deck.css'

export const metadata: Metadata = {
  title: 'Session deck',
  description: 'Designing Agentic Experiences: the session deck, from the seven sutras to the design process.',
}

export default function DeckPage() {
  return <DeckLoader />
}
