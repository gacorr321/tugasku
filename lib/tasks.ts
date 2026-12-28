export const SUBJECTS = [
  'Matematika',
  'Bahasa Indonesia',
  'Bahasa Inggris',
  'IPA',
  'IPS',
  'PPKn',
  'Agama',
  'Informatika',
  'PJOK',
  'Seni Budaya',
  'Lainnya',
] as const

export type Subject = (typeof SUBJECTS)[number]

export const TASK_TYPES = ['PR', 'Tugas Kelompok', 'Proyek', 'Ulangan'] as const

export type TaskType = (typeof TASK_TYPES)[number]

export type StatusFilter = 'semua' | 'belum' | 'selesai' | 'terlambat'

export type Task = {
  id: string
  title: string
  subject: Subject
  teacher: string
  type: TaskType
  deadline: string
  notes: string
  completed: boolean
  createdAt: number
}

export type TaskDraft = Pick<Task, 'title' | 'subject' | 'teacher' | 'type' | 'deadline' | 'notes'>

export type TaskFilters = {
  query: string
  status: StatusFilter
  subject: Subject | 'semua'
  type: TaskType | 'semua'
}

export type TaskStats = {
  total: number
  pending: number
  done: number
  overdue: number
  progress: number
}

export type DeadlineTone = 'overdue' | 'soon' | 'safe' | 'done'

export type DeadlineInfo = {
  tone: DeadlineTone
  badgeLabel: string
  detail: string | null
}

export const STORAGE_KEY = 'pelacak-tugas-sekolah:v1'
export const THEME_STORAGE_KEY = 'tugasku-theme'

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const DAY_IN_MS = 86_400_000

const longDateFormatter = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const shortDateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const deadlineFormatter = new Intl.DateTimeFormat('id-ID', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

export function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

export function toDateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

export function isValidDateKey(key: string): boolean {
  if (!DATE_KEY_PATTERN.test(key)) return false
  return toDateKey(parseDateKey(key)) === key
}

export function daysUntil(deadlineKey: string, today: Date): number {
  const target = parseDateKey(deadlineKey).getTime()
  const base = startOfDay(today).getTime()
  return Math.round((target - base) / DAY_IN_MS)
}

export function formatLongDate(date: Date): string {
  return longDateFormatter.format(date)
}

export function formatShortDate(date: Date): string {
  return shortDateFormatter.format(date)
}

export function formatDeadline(deadlineKey: string): string {
  return deadlineFormatter.format(parseDateKey(deadlineKey))
}

export function getDeadlineInfo(
  task: Pick<Task, 'deadline' | 'completed'>,
  today: Date,
): DeadlineInfo {
  if (task.completed) {
    return { tone: 'done', badgeLabel: 'Selesai', detail: null }
  }

  const days = daysUntil(task.deadline, today)

  if (days < 0) {
    return { tone: 'overdue', badgeLabel: 'Terlambat', detail: `${Math.abs(days)} hari lewat` }
  }
  if (days === 0) {
    return { tone: 'soon', badgeLabel: 'Hari ini', detail: null }
  }
  if (days === 1) {
    return { tone: 'soon', badgeLabel: 'Besok', detail: null }
  }
  if (days === 2) {
    return { tone: 'soon', badgeLabel: '2 hari lagi', detail: null }
  }

  return { tone: 'safe', badgeLabel: `${days} hari lagi`, detail: null }
}

export function computeStats(tasks: Task[], today: Date): TaskStats {
  let done = 0
  let overdue = 0

  for (const task of tasks) {
    if (task.completed) {
      done += 1
    } else if (daysUntil(task.deadline, today) < 0) {
      overdue += 1
    }
  }

  const total = tasks.length

  return {
    total,
    done,
    pending: total - done,
    overdue,
    progress: total === 0 ? 0 : Math.round((done / total) * 100),
  }
}

export function filterAndSortTasks(tasks: Task[], filters: TaskFilters, today: Date): Task[] {
  const needle = filters.query.trim().toLowerCase()

  return tasks
    .filter((task) => {
      if (needle && !task.title.toLowerCase().includes(needle)) return false
      if (filters.subject !== 'semua' && task.subject !== filters.subject) return false
      if (filters.type !== 'semua' && task.type !== filters.type) return false
      if (filters.status === 'belum' && task.completed) return false
      if (filters.status === 'selesai' && !task.completed) return false
      if (
        filters.status === 'terlambat' &&
        (task.completed || daysUntil(task.deadline, today) >= 0)
      ) {
        return false
      }
      return true
    })
    .sort((a, b) => {
      // Tugas yang sudah selesai dikelompokkan di bawah, sisanya urut deadline terdekat.
      if (a.completed !== b.completed) return a.completed ? 1 : -1
      if (a.deadline !== b.deadline) return a.deadline < b.deadline ? -1 : 1
      return a.createdAt - b.createdAt
    })
}

function sanitizeTask(value: unknown): Task | null {
  if (typeof value !== 'object' || value === null) return null

  const raw = value as Record<string, unknown>
  const title = typeof raw.title === 'string' ? raw.title.trim().slice(0, 120) : ''
  const subject = SUBJECTS.includes(raw.subject as Subject) ? (raw.subject as Subject) : null
  const type = TASK_TYPES.includes(raw.type as TaskType) ? (raw.type as TaskType) : 'PR'
  const deadline =
    typeof raw.deadline === 'string' && isValidDateKey(raw.deadline) ? raw.deadline : null

  if (!title || !subject || !deadline) return null

  return {
    id: typeof raw.id === 'string' && raw.id.length > 0 ? raw.id : createTaskId(),
    title,
    subject,
    teacher: typeof raw.teacher === 'string' ? raw.teacher.trim().slice(0, 80) : '',
    type,
    deadline,
    notes: typeof raw.notes === 'string' ? raw.notes.trim().slice(0, 1000) : '',
    completed: raw.completed === true,
    createdAt: typeof raw.createdAt === 'number' ? raw.createdAt : Date.now(),
  }
}

export function readTasks(): Task[] {
  if (typeof window === 'undefined') return []

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed: unknown = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []
    return parsed.map(sanitizeTask).filter((task): task is Task => task !== null)
  } catch {
    return []
  }
}

export function writeTasks(tasks: Task[]): void {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // Penyimpanan penuh atau diblokir: aplikasi tetap berjalan selama sesi ini.
  }
}
