import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { AppLayout } from '@/components/layout/AppLayout'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Siam Cannabis Medical Clinic | Licensed Thai Medical Cannabis',
  description:
    'Thailand\'s premier licensed medical cannabis clinic. Safe, legal access to therapeutic cannabis under qualified medical practitioners.',
  keywords: [
    'medical cannabis',
    'Thailand',
    'licensed clinic',
    'CBD oil',
    'prescription cannabis',
    'MOPH licensed',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
        <AppLayout>{children}</AppLayout>
      </body>
    </html>
  )
}
