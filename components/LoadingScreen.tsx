'use client'

import { useEffect, useState } from 'react'

const messages = [
  'Analyzing your fund profile...',
  'Mapping Malta regulatory pathways...',
  'Structuring your optimal vehicle...',
  'Calculating timeline & costs...',
  'Preparing your Fund Blueprint...',
]

export default function LoadingScreen({ isPitchDeck = false }: { isPitchDeck?: boolean }) {
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % messages.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-8">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-[#C9A84C]/20 rounded-full" />
        <div className="absolute inset-0 border-4 border-t-[#C9A84C] rounded-full animate-spin" />
      </div>
      <div className="text-center">
        <p className="text-lg font-semibold text-[#0A1628] transition-all">{messages[msgIndex]}</p>
        <p className="text-sm text-gray-500 mt-2">
          {isPitchDeck ? 'Our AI is reading your strategy (~15 sec)' : 'Generating your blueprint (~5 sec)'}
        </p>
      </div>
    </div>
  )
}
