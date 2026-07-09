import { Unbounded } from 'next/font/google'
import React from 'react'
import './globals.css'

const unbounded = Unbounded({
  subsets: ['latin', 'cyrillic'],
})

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode
}>) {
  return (
      <html lang="ru">
      <body className={unbounded.className}>
      {children}
      </body>
      </html>
  )
}
