'use client'

import { useRef, useState, type FormEvent } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  SUBJECTS,
  TASK_TYPES,
  isValidDateKey,
  type Subject,
  type Task,
  type TaskDraft,
  type TaskType,
} from '@/lib/tasks'
import { cn } from '@/lib/utils'

const inputClassName =
  'h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20'

const selectClassName =
  'h-10 w-full appearance-none rounded-xl border border-input bg-background pl-3 pr-9 text-sm text-foreground shadow-xs outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20'

const textareaClassName =
  'min-h-20 w-full resize-y rounded-xl border border-input bg-background px-3 py-2.5 text-sm leading-relaxed text-foreground shadow-xs outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30'

type FieldErrors = {
  title?: string
  subject?: string
  deadline?: string
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  task: Task | null
  onSave: (draft: TaskDraft) => void
}

export function TaskFormDialog({ open, onOpenChange, task, onSave }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton
        className="max-h-[calc(100dvh-2rem)] gap-0 overflow-hidden rounded-3xl border border-border p-0 shadow-xl ring-0 sm:max-w-xl"
      >
        {open && (
          <TaskForm
            key={task?.id ?? 'baru'}
            task={task}
            onCancel={() => onOpenChange(false)}
            onSave={onSave}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function TaskForm({
  task,
  onCancel,
  onSave,
}: {
  task: Task | null
  onCancel: () => void
  onSave: (draft: TaskDraft) => void
}) {
  const isEdit = task !== null
  const [title, setTitle] = useState(task?.title ?? '')
  const [subject, setSubject] = useState<Subject | ''>(task?.subject ?? '')
  const [teacher, setTeacher] = useState(task?.teacher ?? '')
  const [type, setType] = useState<TaskType>(task?.type ?? 'PR')
  const [deadline, setDeadline] = useState(task?.deadline ?? '')
  const [notes, setNotes] = useState(task?.notes ?? '')
  const [errors, setErrors] = useState<FieldErrors>({})

  const titleRef = useRef<HTMLInputElement>(null)
  const subjectRef = useRef<HTMLSelectElement>(null)
  const deadlineRef = useRef<HTMLInputElement>(null)

  function clearError(field: keyof FieldErrors) {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: FieldErrors = {}
    const cleanTitle = title.trim()

    if (!cleanTitle) nextErrors.title = 'Judul tugas wajib diisi.'
    if (!subject) nextErrors.subject = 'Pilih mata pelajaran dulu, ya.'
    if (!deadline) nextErrors.deadline = 'Deadline wajib diisi.'
    else if (!isValidDateKey(deadline)) nextErrors.deadline = 'Tanggal tidak valid.'

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.title) titleRef.current?.focus()
      else if (nextErrors.subject) subjectRef.current?.focus()
      else deadlineRef.current?.focus()
      return
    }

    onSave({
      title: cleanTitle.slice(0, 120),
      subject: subject as Subject,
      teacher: teacher.trim().slice(0, 80),
      type,
      deadline,
      notes: notes.trim().slice(0, 500),
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-h-[calc(100dvh-2rem)] flex-col">
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
        <DialogHeader className="gap-1.5 pr-8 text-left">
          <DialogTitle className="font-display text-xl font-bold">
            {isEdit ? 'Edit tugas' : 'Tambah tugas baru'}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? 'Perbarui data tugasnya, lalu simpan perubahan.'
              : 'Isi data tugasnya, ya. Kolom bertanda * wajib diisi.'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-1.5">
          <label htmlFor="task-title" className="text-sm font-semibold text-foreground">
            Judul tugas <RequiredMark />
          </label>
          <input
            ref={titleRef}
            id="task-title"
            name="title"
            type="text"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value)
              clearError('title')
            }}
            maxLength={120}
            autoFocus
            autoComplete="off"
            placeholder="Contoh: PR aljabar halaman 42"
            aria-invalid={errors.title ? true : undefined}
            aria-describedby={errors.title ? 'task-title-error' : undefined}
            className={inputClassName}
          />
          {errors.title && (
            <p id="task-title-error" role="alert" className="text-xs font-medium text-destructive">
              {errors.title}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="task-subject" className="text-sm font-semibold text-foreground">
              Mata pelajaran <RequiredMark />
            </label>
            <div className="relative">
              <select
                ref={subjectRef}
                id="task-subject"
                name="subject"
                value={subject}
                onChange={(event) => {
                  setSubject(event.target.value as Subject | '')
                  clearError('subject')
                }}
                aria-invalid={errors.subject ? true : undefined}
                aria-describedby={errors.subject ? 'task-subject-error' : undefined}
                className={cn(selectClassName, subject === '' && 'text-muted-foreground')}
              >
                <option value="" disabled>
                  Pilih mata pelajaran
                </option>
                {SUBJECTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
            {errors.subject && (
              <p
                id="task-subject-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.subject}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="task-deadline" className="text-sm font-semibold text-foreground">
              Deadline <RequiredMark />
            </label>
            <input
              ref={deadlineRef}
              id="task-deadline"
              name="deadline"
              type="date"
              value={deadline}
              onChange={(event) => {
                setDeadline(event.target.value)
                clearError('deadline')
              }}
              aria-invalid={errors.deadline ? true : undefined}
              aria-describedby={errors.deadline ? 'task-deadline-error' : undefined}
              className={inputClassName}
            />
            {errors.deadline && (
              <p
                id="task-deadline-error"
                role="alert"
                className="text-xs font-medium text-destructive"
              >
                {errors.deadline}
              </p>
            )}
          </div>
        </div>

        <fieldset className="space-y-1.5">
          <legend className="mb-1.5 text-sm font-semibold text-foreground">Jenis tugas</legend>
          <div className="flex flex-wrap gap-2">
            {TASK_TYPES.map((item) => (
              <label
                key={item}
                className="flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-border bg-background px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted has-[:checked]:border-primary has-[:checked]:bg-accent has-[:checked]:text-primary has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40"
              >
                <input
                  type="radio"
                  name="type"
                  value={item}
                  checked={type === item}
                  onChange={() => setType(item)}
                  className="sr-only"
                />
                {type === item && <Check className="size-3.5 shrink-0" aria-hidden="true" />}
                <span>{item}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="space-y-1.5">
          <label htmlFor="task-teacher" className="text-sm font-semibold text-foreground">
            Nama guru{' '}
            <span className="font-normal text-muted-foreground">(opsional)</span>
          </label>
          <input
            id="task-teacher"
            name="teacher"
            type="text"
            value={teacher}
            onChange={(event) => setTeacher(event.target.value)}
            maxLength={80}
            autoComplete="off"
            placeholder="Contoh: Bu Sari"
            className={inputClassName}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="task-notes" className="text-sm font-semibold text-foreground">
            Catatan <span className="font-normal text-muted-foreground">(opsional)</span>
          </label>
          <textarea
            id="task-notes"
            name="notes"
            rows={3}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            maxLength={500}
            placeholder="Contoh: kerjakan nomor 1-10, dikumpulkan lewat buku tulis"
            className={textareaClassName}
          />
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-2 border-t border-border bg-muted/40 p-4 sm:flex-row sm:justify-end sm:px-6">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="h-10 rounded-xl px-4 font-semibold"
        >
          Batal
        </Button>
        <Button type="submit" className="h-10 rounded-xl px-4 font-semibold">
          {isEdit ? 'Simpan perubahan' : 'Simpan tugas'}
        </Button>
      </div>
    </form>
  )
}

function RequiredMark() {
  return (
    <>
      <span className="text-destructive" aria-hidden="true">
        *
      </span>
      <span className="sr-only"> (wajib)</span>
    </>
  )
}
