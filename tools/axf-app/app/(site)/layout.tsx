import { TopBar } from '@/components/axf/top-bar'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <TopBar />
      <div className="flex flex-1 flex-col">{children}</div>
      <footer className="border-t bg-surface">
        <div className="mx-auto w-full py-6 text-[length:var(--text-sm)] text-muted-foreground" style={{ maxWidth: 'calc(var(--container) + 2 * var(--gutter))', paddingInline: 'var(--gutter)' }}>
          <p>© {new Date().getFullYear()} Amit Kumar Tiwari · Bengaluru, India · <a href="/resources" className="underline underline-offset-4 hover:text-foreground">Back to Practice</a></p>
        </div>
      </footer>
    </div>
  )
}
