'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { AppHeader } from '@/components/app-header'
import { DeleteTaskDialog } from '@/components/delete-task-dialog'
import { SummarySection } from '@/components/summary-section'
import { TaskFormDialog } from '@/components/task-form-dialog'
import { TaskList } from '@/components/task-list'
import { TaskToolbar } from '@/components/task-toolbar'
import { Button } from '@/components/ui/button'
import { useTasks } from '@/hooks/use-tasks'
import { useToday } from '@/hooks/use-today'
import {
  computeStats,
  filterAndSortTasks,
  type Task,
  type TaskDraft,
  type TaskFilters,
} from '@/lib/tasks'

const DEFAULT_FILTERS: TaskFilters = {
  query: '',
  status: 'semua',
  subject: 'semua',
  type: 'semua',
}

export function TaskTracker() {
  const { tasks, hydrated, addTask, updateTask, deleteTask, toggleTask } = useTasks()
  const today = useToday()

  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS)
  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null)

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now(), message })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const ready = hydrated && today !== null
  const currentDate = today ?? new Date()

  const stats = useMemo(() => computeStats(tasks, currentDate), [tasks, currentDate])
  const visibleTasks = useMemo(
    () => filterAndSortTasks(tasks, filters, currentDate),
    [tasks, filters, currentDate],
  )

  const hasActiveFilters =
    filters.query.trim() !== '' ||
    filters.status !== 'semua' ||
    filters.subject !== 'semua' ||
    filters.type !== 'semua'

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), [])

  function openAddForm() {
    setEditingTask(null)
    setFormOpen(true)
  }

  function openEditForm(task: Task) {
    setEditingTask(task)
    setFormOpen(true)
  }

  function handleFormOpenChange(open: boolean) {
    setFormOpen(open)
    if (!open) setEditingTask(null)
  }

  function handleSave(draft: TaskDraft) {
    if (editingTask) {
      updateTask(editingTask.id, draft)
      showToast('Perubahan tugas sudah disimpan.')
    } else {
      addTask(draft)
      showToast('Tugas baru berhasil ditambahkan.')
    }
    setFormOpen(false)
    setEditingTask(null)
  }

  function handleToggle(task: Task) {
    toggleTask(task.id)
    showToast(task.completed ? 'Tugas ditandai belum selesai.' : 'Mantap! Tugas ditandai selesai.')
  }

  function handleConfirmDelete() {
    if (!taskToDelete) return
    deleteTask(taskToDelete.id)
    setTaskToDelete(null)
    showToast('Tugas sudah dihapus.')
  }

  return (
    <div className="relative min-h-dvh overflow-hidden">
      <div
        aria-hidden="true"
        className="paper-grid pointer-events-none absolute inset-x-0 top-0 h-[520px]"
      />

      <AppHeader today={today} />

      <main className="relative mx-auto w-full max-w-5xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8">
        {ready ? (
          <>
            <section aria-label="Ringkasan tugas">
              <SummarySection stats={stats} />
            </section>

            <section aria-labelledby="daftar-tugas-heading" className="mt-10 sm:mt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2
                    id="daftar-tugas-heading"
                    className="font-display text-xl font-bold tracking-tight sm:text-2xl"
                  >
                    Daftar tugas
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                    Diurutkan otomatis dari deadline terdekat. Tugas yang sudah selesai ada di
                    bagian bawah.
                  </p>
                </div>
                <Button
                  type="button"
                  onClick={openAddForm}
                  className="h-10 w-full rounded-xl px-4 text-sm font-semibold shadow-sm sm:w-auto"
                >
                  <Plus className="size-4" aria-hidden="true" />
                  Tambah tugas
                </Button>
              </div>

              {tasks.length > 0 && (
                <TaskToolbar
                  filters={filters}
                  onChange={setFilters}
                  onReset={resetFilters}
                  hasActiveFilters={hasActiveFilters}
                  resultCount={visibleTasks.length}
                  totalCount={tasks.length}
                />
              )}

              <TaskList
                tasks={visibleTasks}
                totalCount={tasks.length}
                today={currentDate}
                onToggle={handleToggle}
                onEdit={openEditForm}
                onRequestDelete={setTaskToDelete}
                onAdd={openAddForm}
                onResetFilters={resetFilters}
              />
            </section>

            <footer className="mt-12 text-center text-xs leading-relaxed text-muted-foreground">
              Data tugasmu tersimpan otomatis di perangkat ini saja, tanpa perlu daftar atau
              login.
            </footer>
          </>
        ) : (
          <LoadingSkeleton />
        )}
      </main>

      <TaskFormDialog
        open={formOpen}
        onOpenChange={handleFormOpenChange}
        task={editingTask}
        onSave={handleSave}
      />

      <DeleteTaskDialog
        task={taskToDelete}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4"
        >
          <p className="animate-in fade-in slide-in-from-bottom-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background shadow-lg">
            {toast.message}
          </p>
        </div>
      )}
    </div>
  )
}

function LoadingSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse space-y-4">
      <div className="h-40 rounded-3xl border border-border bg-card" />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-24 rounded-2xl border border-border bg-card" />
        ))}
      </div>
      <div className="space-y-3 pt-8">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-28 rounded-2xl border border-border bg-card" />
        ))}
      </div>
    </div>
  )
}
