import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Ивантеевская упаковка — Подарочные пакеты ручной сборки',
  description: 'Производство подарочных пакетов из крафт и мелованной бумаги. Ручная сборка. Нанесение логотипа. Любые размеры и тиражи.',
  keywords: 'подарочные пакеты, крафт пакеты, пакеты с логотипом, упаковка для бизнеса, мелованная бумага',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
