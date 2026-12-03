import type { Metadata } from 'next'
import { DeckPlayer } from '@/components/deck/deck-player'

export const metadata: Metadata = {
  title: 'Presentation deck',
  description: 'The end-to-end agentic experience process as a presentation deck, with speaker notes.',
}

export default function DeckPage() {
  return <DeckPlayer />
}
