'use client'

import { useCallback, useEffect, useState } from 'react'
import { createTaskId, readTasks, writeTasks, type Task, type TaskDraft } from '@/lib/tasks'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setTasks(readTasks())
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (hydrated) writeTasks(tasks)
  }, [tasks, hydrated])

  const addTask = useCallback((draft: TaskDraft) => {
    setTasks((prev) => [
      ...prev,
      { ...draft, id: createTaskId(), completed: false, createdAt: Date.now() },
    ])
  }, [])

  const updateTask = useCallback((id: string, draft: TaskDraft) => {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, ...draft } : task)))
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    )
  }, [])

  return { tasks, hydrated, addTask, updateTask, deleteTask, toggleTask }
}
