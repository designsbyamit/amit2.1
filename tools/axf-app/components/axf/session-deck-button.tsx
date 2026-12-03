import { ExternalLink, Presentation } from 'lucide-react'
import { sessionDeckUrl } from '@/lib/axf/kit'
import { cn } from '@/lib/utils'

export function SessionDeckButton({ className }: { className?: string }) {
  return (
    <a
      href={sessionDeckUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'btn btn-primary w-fit',
        className,
      )}
    >
      <Presentation className="size-4" aria-hidden="true" />
      Open the session deck
      <ExternalLink className="size-3.5" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
