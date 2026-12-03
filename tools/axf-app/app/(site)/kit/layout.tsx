import { KitNav } from '@/components/axf/side-nav'

export default function KitLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[calc(var(--container)+2*var(--gutter))] flex-1 flex-col lg:flex-row">
      <KitNav />
      <main className="min-w-0 flex-1 px-4 py-10 md:px-10 lg:py-14">
        <div className="mx-auto flex max-w-5xl flex-col gap-12">{children}</div>
      </main>
    </div>
  )
}
