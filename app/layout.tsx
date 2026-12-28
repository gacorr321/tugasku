import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from 'next/font/google'
import { THEME_STORAGE_KEY } from '@/lib/tasks'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Pelacak Tugas Sekolah — Tugasku',
  description:
    'Pelacak tugas sekolah untuk siswa SMP dan SMA: catat PR, tugas kelompok, proyek, dan ulangan, atur deadline, lalu pantau progres belajarmu. Data tersimpan di perangkatmu sendiri.',
  keywords: ['pelacak tugas', 'tugas sekolah', 'siswa SMP', 'siswa SMA', 'deadline tugas', 'PR'],
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f2f6fc' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1220' },
  ],
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const theme = (await cookies()).get(THEME_STORAGE_KEY)?.value
  const themeClass = theme === 'dark' ? ' dark' : ''

  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${bricolage.variable} bg-background${themeClass}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
