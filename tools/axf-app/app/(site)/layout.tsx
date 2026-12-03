import { TopBar } from '@/components/axf/top-bar'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <TopBar />
      <div className="flex flex-1 flex-col">{children}</div>
      <footer className="border-t bg-surface">
        <div className="mx-auto max-w-screen-2xl px-4 py-4 text-xs text-muted-foreground md:px-8">
          <p>Invent For Customers · Amit Kumar Tiwari</p>
        </div>
      </footer>
    </div>
  )
}
