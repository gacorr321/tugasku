import { NotebookPen, Plus, RotateCcw, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TaskCard } from '@/components/task-card'
import type { Task } from '@/lib/tasks'

type Props = {
  tasks: Task[]
  totalCount: number
  today: Date
  onToggle: (task: Task) => void
  onEdit: (task: Task) => void
  onRequestDelete: (task: Task) => void
  onAdd: () => void
  onResetFilters: () => void
}

export function TaskList({
  tasks,
  totalCount,
  today,
  onToggle,
  onEdit,
  onRequestDelete,
  onAdd,
  onResetFilters,
}: Props) {
  if (totalCount === 0) {
    return (
      <div className="mt-6 flex flex-col items-center rounded-3xl border-2 border-dashed border-border bg-card/70 px-5 py-12 text-center sm:px-8 sm:py-16">
        <span className="grid size-16 place-items-center rounded-2xl bg-highlight text-highlight-foreground shadow-sm">
          <NotebookPen className="size-8" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold sm:text-2xl">Belum ada tugas, nih!</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground text-pretty">
          Yuk catat tugas pertamamu. Cukup isi judul, mata pelajaran, dan deadline. Warnanya nanti
          membantu kamu melihat mana yang mendesak.
        </p>
        <Button
          type="button"
          size="lg"
          onClick={onAdd}
          className="mt-6 h-11 rounded-xl px-5 text-sm font-semibold"
        >
          <Plus className="size-4" aria-hidden="true" />
          Tambah tugas pertama
        </Button>
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <div className="mt-6 flex flex-col items-center rounded-3xl border-2 border-dashed border-border bg-card/70 px-5 py-12 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-accent text-primary">
          <Search className="size-7" aria-hidden="true" />
        </span>
        <h3 className="mt-4 font-display text-lg font-bold sm:text-xl">
          Tidak ada tugas yang cocok
        </h3>
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
          Coba kata kunci lain, atau reset filter supaya semua tugas tampil lagi.
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={onResetFilters}
          className="mt-5 h-10 rounded-xl px-4 font-semibold"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Reset filter
        </Button>
      </div>
    )
  }

  return (
    <ul className="mt-6 space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          today={today}
          onToggle={onToggle}
          onEdit={onEdit}
          onRequestDelete={onRequestDelete}
        />
      ))}
    </ul>
  )
}
