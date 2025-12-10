import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Telegram Userbot Manager',
  description: 'Multi-tenant Telegram userbot with AI filtering and forwarding',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
