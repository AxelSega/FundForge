import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Altarius FundForge — Launch your Malta fund in 10 days',
  description: 'Answer 7 questions. Get your personalized Fund Blueprint — free, in 3 minutes. Powered by Altarius Group, Malta\'s licensed AIFM and CASP MiCA operator.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#F8F9FC]">{children}</body>
    </html>
  )
}
