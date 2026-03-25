'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useFundForgeStore } from '@/lib/store'
import QuestionCard from '@/components/QuestionCard'
import ProgressBar from '@/components/ProgressBar'
import Navbar from '@/components/Navbar'
import { QuestionnaireAnswers } from '@/lib/types'

const QUESTIONS: {
  key: keyof QuestionnaireAnswers
  question: string
  options: { label: string; value: string }[]
}[] = [
  {
    key: 'strategy',
    question: 'What best describes your investment strategy?',
    options: [
      { label: '🏦 Traditional (equities, bonds, real estate, PE)', value: 'Traditional' },
      { label: '₿ Crypto / Digital Assets', value: 'Crypto / Digital Assets' },
      { label: '⚖️ Hybrid (traditional + crypto)', value: 'Hybrid' },
      { label: '📊 Hedge Fund / Multi-strategy', value: 'Hedge Fund / Multi-strategy' },
    ],
  },
  {
    key: 'aum',
    question: 'What is your target Assets Under Management?',
    options: [
      { label: 'Under €5M', value: 'Under €5M' },
      { label: '€5M – €25M', value: '€5M – €25M' },
      { label: '€25M – €100M', value: '€25M – €100M' },
      { label: 'Over €100M', value: 'Over €100M' },
    ],
  },
  {
    key: 'investorType',
    question: 'Who are your target investors?',
    options: [
      { label: '👨‍👩‍👧 Family Office / HNWI', value: 'Family Office / HNWI' },
      { label: '🤝 Professional Investors', value: 'Professional Investors' },
      { label: '🏛️ Institutional Investors', value: 'Institutional Investors' },
      { label: '🌍 Retail Investors', value: 'Retail Investors' },
    ],
  },
  {
    key: 'geography',
    question: 'What is your primary investment geography?',
    options: [
      { label: '🇪🇺 European Union', value: 'European Union' },
      { label: '🌐 Global', value: 'Global' },
      { label: '🌍 MENA', value: 'MENA' },
      { label: '🌎 Americas / Other', value: 'Americas / Other' },
    ],
  },
  {
    key: 'timeline',
    question: 'How soon are you looking to launch?',
    options: [
      { label: '🚀 ASAP (< 3 months)', value: 'ASAP (< 3 months)' },
      { label: '📅 3 to 6 months', value: '3 to 6 months' },
      { label: '🗓️ 6 to 12 months', value: '6 to 12 months' },
      { label: '🔍 Exploratory / no firm timeline', value: 'Exploratory / no firm timeline' },
    ],
  },
  {
    key: 'situation',
    question: 'Where are you in the process?',
    options: [
      { label: '✨ Starting from scratch', value: 'Starting from scratch' },
      { label: '🔄 Migrating an existing fund', value: 'Migrating an existing fund' },
      { label: '🏗️ Have a structure, need optimization', value: 'Have a structure, need optimization' },
      { label: '💼 Have investors, need a vehicle', value: 'Have investors, need a vehicle' },
    ],
  },
  {
    key: 'regulatory',
    question: 'Any specific regulatory requirements?',
    options: [
      { label: '📋 AIFM license required', value: 'AIFM license required' },
      { label: '🔐 MiCA / CASP compliance needed', value: 'MiCA / CASP compliance needed' },
      { label: '🇺🇸 SEC registration / US investors', value: 'SEC registration / US investors' },
      { label: '❓ Not sure — I need guidance', value: 'Not sure — I need guidance' },
    ],
  },
]

export default function QuestionnairePage() {
  const router = useRouter()
  const { answers, setAnswer } = useFundForgeStore()
  const [step, setStep] = useState(0)

  const current = QUESTIONS[step]
  const selected = answers[current.key]

  function handleSelect(value: string) {
    setAnswer(current.key, value)
    setTimeout(() => {
      if (step < QUESTIONS.length - 1) {
        setStep(step + 1)
      } else {
        router.push('/contact')
      }
    }, 300)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16">
        <div className="w-full max-w-2xl mx-auto mb-10">
          <ProgressBar current={step + 1} total={QUESTIONS.length} />
        </div>
        <QuestionCard
          question={current.question}
          options={current.options}
          selected={selected}
          onSelect={handleSelect}
        />
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="mt-8 text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← Back
          </button>
        )}
      </main>
    </div>
  )
}
