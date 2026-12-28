import { ChevronDown, RotateCcw, Search, X } from 'lucide-react'
import {
  SUBJECTS,
  TASK_TYPES,
  type StatusFilter,
  type Subject,
  type TaskFilters,
  type TaskType,
} from '@/lib/tasks'

type Props = {
  filters: TaskFilters
  onChange: (next: TaskFilters) => void
  onReset: () => void
  hasActiveFilters: boolean
  resultCount: number
  totalCount: number
}

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'semua', label: 'Semua status' },
  { value: 'belum', label: 'Belum selesai' },
  { value: 'selesai', label: 'Selesai' },
  { value: 'terlambat', label: 'Terlambat' },
]

const selectClassName =
  'h-10 w-full appearance-none rounded-xl border border-input bg-background pl-3 pr-8 text-sm text-foreground shadow-xs outline-none transition-colors hover:bg-muted/60 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

export function TaskToolbar({
  filters,
  onChange,
  onReset,
  hasActiveFilters,
  resultCount,
  totalCount,
}: Props) {
  return (
    <div className="mt-5 rounded-2xl border border-border bg-card p-3 shadow-sm sm:p-4">
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[minmax(0,1fr)_10.5rem_11rem_11.5rem]">
        <div className="relative col-span-2 md:col-span-1">
          <label htmlFor="cari-tugas" className="sr-only">
            Cari tugas berdasarkan judul
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id="cari-tugas"
            type="search"
            value={filters.query}
            onChange={(event) => onChange({ ...filters, query: event.target.value })}
            placeholder="Cari judul tugas..."
            className="h-10 w-full rounded-xl border border-input bg-background pl-9 pr-9 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
          />
          {filters.query !== '' && (
            <button
              type="button"
              onClick={() => onChange({ ...filters, query: '' })}
              aria-label="Hapus kata kunci pencarian"
              className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="relative">
          <label htmlFor="filter-status" className="sr-only">
            Filter berdasarkan status
          </label>
          <select
            id="filter-status"
            value={filters.status}
            onChange={(event) =>
              onChange({ ...filters, status: event.target.value as StatusFilter })
            }
            className={selectClassName}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>

        <div className="relative">
          <label htmlFor="filter-mapel" className="sr-only">
            Filter berdasarkan mata pelajaran
          </label>
          <select
            id="filter-mapel"
            value={filters.subject}
            onChange={(event) =>
              onChange({ ...filters, subject: event.target.value as Subject | 'semua' })
            }
            className={selectClassName}
          >
            <option value="semua">Semua mapel</option>
            {SUBJECTS.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>

        <div className="relative col-span-2 md:col-span-1">
          <label htmlFor="filter-jenis" className="sr-only">
            Filter berdasarkan jenis tugas
          </label>
          <select
            id="filter-jenis"
            value={filters.type}
            onChange={(event) =>
              onChange({ ...filters, type: event.target.value as TaskType | 'semua' })
            }
            className={selectClassName}
          >
            <option value="semua">Semua jenis</option>
            {TASK_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      </div>

      {hasActiveFilters && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
          <p className="text-xs font-medium text-muted-foreground" role="status">
            Menampilkan {resultCount} dari {totalCount} tugas
          </p>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-primary transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Reset filter
          </button>
        </div>
      )}
    </div>
  )
}
