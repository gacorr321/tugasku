import { CalendarDays, ClipboardCheck } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { formatLongDate, formatShortDate } from '@/lib/tasks'

export function AppHeader({ today }: { today: Date | null }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
            <ClipboardCheck className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Tugasku</p>
            <h1 className="font-display text-lg font-bold leading-tight tracking-tight sm:text-xl">
              Pelacak Tugas Sekolah
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-sm sm:text-sm">
            <CalendarDays className="size-4 shrink-0 text-primary" aria-hidden="true" />
            {today ? (
              <>
                <span className="hidden md:inline">{formatLongDate(today)}</span>
                <span className="md:hidden">{formatShortDate(today)}</span>
              </>
            ) : (
              <span
                className="inline-block h-4 w-24 animate-pulse rounded-full bg-muted"
                aria-hidden="true"
              />
            )}
          </p>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
