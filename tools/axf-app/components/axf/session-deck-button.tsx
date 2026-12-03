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
        'inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90',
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
