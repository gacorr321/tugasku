'use client'

import { useEffect, useState } from 'react'

// Mengembalikan tanggal hari ini setelah komponen terpasang di browser,
// lalu menyegarkannya tiap menit agar status "Terlambat" ikut berubah.
export function useToday(): Date | null {
  const [today, setToday] = useState<Date | null>(null)

  useEffect(() => {
    setToday(new Date())
    const timer = window.setInterval(() => setToday(new Date()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  return today
}
