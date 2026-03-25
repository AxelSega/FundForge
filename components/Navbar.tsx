'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/">
          <Image src="/logo-padded.png" alt="Altarius" width={140} height={40} className="h-9 w-auto" />
        </Link>
        <a
          href="https://calendly.com/altarius-group"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-[#0A1628] border border-[#C9A84C] text-[#C9A84C] px-4 py-2 rounded-lg hover:bg-[#C9A84C] hover:text-white transition-colors"
        >
          Book a call
        </a>
      </div>
    </nav>
  )
}
