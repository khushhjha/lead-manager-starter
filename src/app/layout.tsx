import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Leads Manager',
  description: 'Manage your leads efficiently',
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