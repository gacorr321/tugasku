import type { ReactNode } from 'react'
import { CheckCheck, CircleAlert, ClipboardList, Clock } from 'lucide-react'
import type { TaskStats } from '@/lib/tasks'
import { cn } from '@/lib/utils'

function getProgressCopy(stats: TaskStats): { title: ReactNode; hint: string } {
  if (stats.total === 0) {
    return {
      title: (
        <>
          Belum ada tugas, yuk <span className="marker">mulai catat</span>!
        </>
      ),
      hint: 'Tugas yang kamu tambahkan nanti muncul di daftar bawah.',
    }
  }

  if (stats.done === stats.total) {
    return {
      title: (
        <>
          Semua tugas sudah <span className="marker">selesai</span>!
        </>
      ),
      hint: 'Kerja bagus! Saatnya istirahat sejenak.',
    }
  }

  if (stats.overdue > 0) {
    return {
      title: (
        <>
          Ada <span className="marker">{stats.overdue} tugas terlambat</span>, segera kejar ya.
        </>
      ),
      hint: 'Selesaikan yang paling dekat dulu, satu per satu.',
    }
  }

  if (stats.done === 0) {
    return {
      title: (
        <>
          Waktunya <span className="marker">mulai mengerjakan</span>.
        </>
      ),
      hint: `${stats.pending} tugas menunggu. Mulai dari deadline terdekat.`,
    }
  }

  return {
    title: (
      <>
        <span className="marker">Sedikit lagi</span>, terus semangat!
      </>
    ),
    hint: `${stats.pending} tugas lagi menuju semua beres.`,
  }
}

const STAT_ITEMS = [
  {
    key: 'total',
    label: 'Total tugas',
    icon: ClipboardList,
    iconClassName: 'bg-accent text-primary',
  },
  {
    key: 'pending',
    label: 'Belum selesai',
    icon: Clock,
    iconClassName: 'bg-highlight text-highlight-foreground',
  },
  {
    key: 'done',
    label: 'Selesai',
    icon: CheckCheck,
    iconClassName: 'bg-status-safe-soft text-status-safe',
  },
  {
    key: 'overdue',
    label: 'Terlambat',
    icon: CircleAlert,
    iconClassName: 'bg-status-overdue-soft text-status-overdue',
  },
] as const

export function SummarySection({ stats }: { stats: TaskStats }) {
  const copy = getProgressCopy(stats)

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Progres tugas
            </p>
            <h2 className="mt-2 font-display text-xl font-bold leading-snug text-balance sm:text-2xl">
              {copy.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">
              {copy.hint}
            </p>
          </div>
          <p
            className="flex shrink-0 items-baseline gap-1 self-start sm:self-center"
            aria-hidden="true"
          >
            <span className="font-display text-5xl font-extrabold leading-none tracking-tight sm:text-6xl">
              {stats.progress}
            </span>
            <span className="font-display text-2xl font-bold text-primary">%</span>
          </p>
        </div>

        <div
          role="progressbar"
          aria-label="Persentase tugas selesai"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={stats.progress}
          aria-valuetext={`${stats.progress}% tugas selesai`}
          className="mt-5 h-3.5 w-full overflow-hidden rounded-full bg-secondary"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${stats.progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs font-medium text-muted-foreground">
          {stats.done} dari {stats.total} tugas selesai
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {STAT_ITEMS.map(({ key, label, icon: Icon, iconClassName }) => (
          <div
            key={key}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:gap-4"
          >
            <span
              className={cn(
                'grid size-11 shrink-0 place-items-center rounded-xl',
                iconClassName,
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-2xl font-bold leading-none sm:text-3xl">
                {stats[key]}
              </p>
              <p className="mt-1.5 text-xs font-medium text-muted-foreground sm:text-sm">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
