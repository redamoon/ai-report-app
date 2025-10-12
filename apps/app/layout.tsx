import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Report App',
  description: 'AI-powered sales prediction and reporting',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}

