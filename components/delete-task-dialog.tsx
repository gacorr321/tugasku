'use client'

import { Trash2 } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import type { Task } from '@/lib/tasks'

type Props = {
  task: Task | null
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteTaskDialog({ task, onCancel, onConfirm }: Props) {
  return (
    <AlertDialog
      open={task !== null}
      onOpenChange={(open) => {
        if (!open) onCancel()
      }}
    >
      <AlertDialogContent className="rounded-3xl border border-border p-5 shadow-xl ring-0 sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogMedia className="rounded-2xl bg-destructive/10 text-destructive">
            <Trash2 className="size-5" aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle className="font-display text-lg font-bold">
            Hapus tugas ini?
          </AlertDialogTitle>
          <AlertDialogDescription className="leading-relaxed">
            {task && (
              <>
                Tugas{' '}
                <span className="font-semibold text-foreground">&ldquo;{task.title}&rdquo;</span>{' '}
                akan dihapus permanen dan tidak bisa dikembalikan.
              </>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="-mx-5 -mb-5 mt-1 flex flex-col gap-2 rounded-b-3xl border-t border-border bg-muted/40 p-4 sm:flex-row sm:justify-end">
          <AlertDialogCancel className="h-10 rounded-xl px-4 font-semibold">Batal</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="h-10 rounded-xl bg-destructive px-4 font-semibold text-destructive-foreground hover:bg-destructive/90"
          >
            Ya, hapus
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
