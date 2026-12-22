import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  title: 'Abhi Khatiwada — Frontend Engineer & Designer',
  description:
    'Abhi Khatiwada is a frontend engineer and designer from Nepal building responsive interfaces, visual systems, and thoughtful interactions.',
  metadataBase: new URL('https://abhi88.com.np'),
  openGraph: {
    title: 'Abhi Khatiwada — Frontend Engineer & Designer',
    description: 'Designing interfaces that make the web feel clear.',
    url: 'https://abhi88.com.np',
    siteName: 'Abhi Khatiwada',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#141513',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
