import { Presentation } from 'lucide-react'
import { sessionDeckUrl } from '@/lib/axf/kit'
import { cn } from '@/lib/utils'

// A plain link, not a client-side route: the deck sets up its own full-screen page
export function SessionDeckButton({ className }: { className?: string }) {
  return (
    <a href={sessionDeckUrl} className={cn('btn btn-primary w-fit', className)}>
      <Presentation className="size-4" aria-hidden="true" />
      Open the session deck
    </a>
  )
}
