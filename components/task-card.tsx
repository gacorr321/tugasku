import {
  CalendarDays,
  Check,
  CheckCheck,
  CircleAlert,
  Clock,
  Pencil,
  Trash2,
  UserRound,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDeadline, getDeadlineInfo, type DeadlineTone, type Task } from '@/lib/tasks'
import { cn } from '@/lib/utils'

const TONE_STYLES: Record<
  DeadlineTone,
  { badge: string; date: string; icon: typeof Clock }
> = {
  overdue: {
    badge: 'border-status-overdue-border bg-status-overdue-soft text-status-overdue',
    date: 'text-status-overdue',
    icon: CircleAlert,
  },
  soon: {
    badge: 'border-status-soon-border bg-status-soon-soft text-status-soon',
    date: 'text-status-soon',
    icon: Clock,
  },
  safe: {
    badge: 'border-status-safe-border bg-status-safe-soft text-status-safe',
    date: 'text-status-safe',
    icon: CalendarDays,
  },
  done: {
    badge: 'border-status-done-border bg-status-done-soft text-status-done',
    date: 'text-muted-foreground',
    icon: CheckCheck,
  },
}

type Props = {
  task: Task
  today: Date
  onToggle: (task: Task) => void
  onEdit: (task: Task) => void
  onRequestDelete: (task: Task) => void
}

export function TaskCard({ task, today, onToggle, onEdit, onRequestDelete }: Props) {
  const done = task.completed
  const info = getDeadlineInfo(task, today)
  const tone = TONE_STYLES[info.tone]
  const ToneIcon = tone.icon

  return (
    <li
      className={cn(
        'rounded-2xl border p-4 shadow-sm transition-colors sm:p-5',
        done ? 'border-border/70 bg-muted/50' : 'border-border bg-card',
      )}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <button
          type="button"
          role="checkbox"
          aria-checked={done}
          aria-label={done ? `Tandai "${task.title}" belum selesai` : `Tandai "${task.title}" selesai`}
          onClick={() => onToggle(task)}
          className={cn(
            'mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg border-2 transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40',
            done
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-input bg-background text-transparent hover:border-primary hover:bg-accent',
          )}
        >
          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3
              className={cn(
                'font-display text-base font-bold leading-snug text-pretty sm:text-lg',
                done && 'text-muted-foreground line-through decoration-2',
              )}
            >
              {task.title}
            </h3>
            <div className="-mr-1.5 -mt-1.5 flex shrink-0 items-center gap-0.5">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => onEdit(task)}
                aria-label={`Edit tugas "${task.title}"`}
                className="size-8 text-muted-foreground hover:text-foreground"
              >
                <Pencil className="size-4" aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => onRequestDelete(task)}
                aria-label={`Hapus tugas "${task.title}"`}
                className="size-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-1.5">
            <span
              className={cn(
                'inline-flex items-center rounded-lg px-2 py-0.5 text-xs font-semibold',
                done ? 'bg-muted text-muted-foreground' : 'bg-accent text-primary',
              )}
            >
              {task.subject}
            </span>
            <span
              className={cn(
                'inline-flex items-center rounded-lg px-2 py-0.5 text-xs font-medium',
                done ? 'bg-muted text-muted-foreground' : 'bg-secondary text-secondary-foreground',
              )}
            >
              {task.type}
            </span>
            {task.teacher && (
              <span className="inline-flex items-center gap-1 pl-1 text-xs font-medium text-muted-foreground">
                <UserRound className="size-3.5" aria-hidden="true" />
                {task.teacher}
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                tone.badge,
              )}
            >
              <ToneIcon className="size-3.5" aria-hidden="true" />
              {info.badgeLabel}
            </span>
            <span
              className={cn(
                'inline-flex flex-wrap items-center gap-x-1 text-xs font-medium',
                tone.date,
              )}
            >
              <CalendarDays className="size-3.5" aria-hidden="true" />
              <span>Deadline {formatDeadline(task.deadline)}</span>
              {info.detail && <span>({info.detail})</span>}
            </span>
          </div>

          {task.notes && (
            <p
              className={cn(
                'mt-3 whitespace-pre-line rounded-xl px-3 py-2 text-sm leading-relaxed',
                done ? 'bg-background/50 text-muted-foreground' : 'bg-muted text-foreground/80',
              )}
            >
              {task.notes}
            </p>
          )}
        </div>
      </div>
    </li>
  )
}
