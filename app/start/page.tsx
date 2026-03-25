'use client'

import { useRouter } from 'next/navigation'
import { useFundForgeStore } from '@/lib/store'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function StartPage() {
  const router = useRouter()
  const { setFlowType } = useFundForgeStore()

  function choose(type: 'questionnaire' | 'upload') {
    setFlowType(type)
    router.push(type === 'questionnaire' ? '/questionnaire' : '/upload')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0A1628] mb-4">How would you like to start?</h1>
          <p className="text-gray-500 text-lg">Choose the path that suits you best. Both take under 3 minutes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          <button
            onClick={() => choose('questionnaire')}
            className="group p-8 bg-white border-2 border-gray-200 rounded-2xl text-left hover:border-[#C9A84C] hover:shadow-lg transition-all duration-200"
          >
            <div className="text-4xl mb-4">📋</div>
            <h2 className="text-xl font-bold text-[#0A1628] mb-2 group-hover:text-[#C9A84C] transition-colors">Answer 7 Questions</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Simple, guided questionnaire. One question at a time. Takes under 3 minutes. No typing required.
            </p>
            <div className="mt-6 text-[#C9A84C] font-semibold text-sm">Start questionnaire →</div>
          </button>

          <button
            onClick={() => choose('upload')}
            className="group p-8 bg-white border-2 border-gray-200 rounded-2xl text-left hover:border-[#C9A84C] hover:shadow-lg transition-all duration-200"
          >
            <div className="text-4xl mb-4">📎</div>
            <h2 className="text-xl font-bold text-[#0A1628] mb-2 group-hover:text-[#C9A84C] transition-colors">Upload My Pitch Deck</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Already have a pitch deck or investment memo? Upload it (PDF or PPTX, max 20MB) and our AI will extract your strategy.
            </p>
            <div className="mt-6 text-[#C9A84C] font-semibold text-sm">Upload deck →</div>
          </button>
        </div>
      </main>
      <Footer />
    </div>
  )
}
