'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize, Minimize, NotebookText } from 'lucide-react'
import { chapters, slides } from '@/lib/deck'
import { SlideView } from './slide-view'
import { cn } from '@/lib/utils'

export function DeckPlayer() {
  const [index, setIndex] = useState(0)
  const [showNotes, setShowNotes] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const stageRef = useRef<HTMLDivElement>(null)

  const slide = slides[index]
  const go = useCallback((i: number) => setIndex(Math.max(0, Math.min(slides.length - 1, i))), [])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen()
    else stageRef.current?.requestFullscreen()
  }, [])

  useEffect(() => {
    const requested = Number(new URLSearchParams(window.location.search).get('slide'))
    if (requested > 0) go(requested - 1)
  }, [go])

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
      if (['ArrowRight', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault()
        go(index + 1)
      } else if (['ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault()
        go(index - 1)
      } else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(slides.length - 1)
      else if (e.key.toLowerCase() === 'n') setShowNotes((v) => !v)
      else if (e.key.toLowerCase() === 'f') toggleFullscreen()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go, toggleFullscreen])

  const chapterStart = (c: string) => slides.findIndex((s) => s.chapter === c)
  const chapterCount = (c: string) => slides.filter((s) => s.chapter === c).length

  return (
    <div className="flex min-h-dvh flex-col bg-muted">
      <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b bg-background px-4">
        <Link href="/" className="flex items-center gap-2 text-sm font-semibold hover:text-primary">
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>
            Agent Experience Design <span className="font-normal text-muted-foreground">Handbook</span>
          </span>
        </Link>
        <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
          <span className="sr-only">Slide </span>
          {index + 1} / {slides.length}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowNotes((v) => !v)}
            aria-pressed={showNotes}
            className={cn(
              'flex h-9 items-center gap-2 rounded-md px-3 text-sm font-semibold hover:bg-muted',
              showNotes && 'bg-primary-soft text-accent-foreground',
            )}
          >
            <NotebookText className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Notes</span>
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="flex size-9 items-center justify-center rounded-md hover:bg-muted"
          >
            {fullscreen ? <Minimize className="size-4" aria-hidden="true" /> : <Maximize className="size-4" aria-hidden="true" />}
            <span className="sr-only">{fullscreen ? 'Exit full screen' : 'Full screen'}</span>
          </button>
        </div>
      </header>

      <nav aria-label="Deck chapters" className="border-b bg-background px-4 py-3">
        <ol className="mx-auto flex max-w-6xl gap-1.5">
          {chapters.map((c) => {
            const start = chapterStart(c)
            const count = chapterCount(c)
            const active = slide.chapter === c
            const progress = active ? ((index - start + 1) / count) * 100 : index > start ? 100 : 0
            return (
              <li key={c} className="min-w-0" style={{ flex: count }}>
                <button type="button" onClick={() => go(start)} className="group flex w-full flex-col gap-1.5 text-left">
                  <span className="relative h-1 w-full overflow-hidden rounded-full bg-border" aria-hidden="true">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
                  </span>
                  <span
                    className={cn(
                      'truncate text-xs',
                      active ? 'font-semibold text-foreground' : 'text-muted-foreground group-hover:text-foreground',
                    )}
                  >
                    {c}
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-4 md:p-8">
        <div
          ref={stageRef}
          className={cn('flex w-full items-center justify-center', fullscreen ? 'h-full bg-ink' : 'max-w-6xl')}
        >
          <div
            className={cn(
              '@container aspect-video w-full overflow-hidden bg-card',
              fullscreen ? 'max-h-dvh max-w-[calc(100dvh*16/9)]' : 'rounded-xl border shadow-sm',
            )}
            role="region"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
          >
            <div className="h-full w-full" style={{ fontSize: '1.45cqw' }}>
              <SlideView slide={slide} />
            </div>
          </div>
        </div>

        <div className="flex w-full max-w-6xl items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="flex h-10 items-center gap-1 rounded-lg border bg-background px-3 text-sm font-semibold hover:bg-muted disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" /> Previous
          </button>
          <p className="hidden text-xs text-muted-foreground md:block">
            Arrow keys to navigate · N for notes · F for full screen
          </p>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === slides.length - 1}
            className="flex h-10 items-center gap-1 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-40"
          >
            Next <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>

        {showNotes && (
          <aside aria-label="Speaker notes" className="w-full max-w-6xl rounded-xl border bg-background p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Speaker notes</p>
            <p className="mt-2 leading-relaxed">{slide.notes}</p>
          </aside>
        )}
      </div>
    </div>
  )
}
