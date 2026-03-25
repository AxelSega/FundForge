'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { useFundForgeStore } from '@/lib/store'
import BlueprintPreview from '@/components/BlueprintPreview'
import LoadingScreen from '@/components/LoadingScreen'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function ResultsPage() {
  const router = useRouter()
  const { blueprint, lead, isGenerating, flowType } = useFundForgeStore()
  const [downloading, setDownloading] = useState(false)

  useEffect(() => {
    if (!isGenerating && !blueprint) {
      router.replace('/')
    }
  }, [blueprint, isGenerating, router])

  async function handleDownload() {
    if (!blueprint || !lead.name) return
    setDownloading(true)
    try {
      const { pdf } = await import('@react-pdf/renderer')
      const BlueprintPDF = (await import('@/components/BlueprintPDF')).default
      const { createElement } = await import('react')

      const doc = createElement(BlueprintPDF, {
        blueprint,
        name: lead.name,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }),
      })
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const blob = await pdf(doc as any).toBlob()

      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `Altarius_FundBlueprint_${lead.name.replace(/\s+/g, '_')}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('PDF generation error:', err)
      alert('PDF generation failed. Please try again.')
    } finally {
      setDownloading(false)
    }
  }

  if (isGenerating || !blueprint) {
    return (
      <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
        <Navbar />
        <main className="flex-1 flex items-center justify-center pt-24">
          <LoadingScreen isPitchDeck={flowType === 'upload'} />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FC]">
      <Navbar />
      <main className="flex-1 px-6 pt-24 pb-16">
        <BlueprintPreview
          blueprint={blueprint}
          name={lead.name}
          onDownload={handleDownload}
          downloading={downloading}
        />
      </main>
      <Footer />
    </div>
  )
}
