'use client'

import { BlueprintData } from '@/lib/types'
import { Button } from '@/components/ui/button'

interface BlueprintPreviewProps {
  blueprint: BlueprintData
  name: string
  onDownload: () => void
  downloading: boolean
}

export default function BlueprintPreview({ blueprint, name, onDownload, downloading }: BlueprintPreviewProps) {
  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-[#0A1628] text-white rounded-2xl p-8 text-center">
        <p className="text-[#C9A84C] text-sm font-medium uppercase tracking-widest mb-2">Your Fund Blueprint</p>
        <h1 className="text-3xl font-bold mb-1">Prepared for {name}</h1>
        <p className="text-gray-400 text-sm">Malta's #1 Fund Solutions Provider — AIFM | CASP MiCA</p>
      </div>

      {/* Recommended Structure */}
      <Section title="🏛️ Recommended Structure" content={blueprint.recommendedStructure} />

      {/* Regulatory */}
      <Section title="📋 Regulatory Pathway" content={blueprint.regulatoryPathway} />

      {/* Timeline */}
      <Section title="📅 Launch Timeline" content={blueprint.timeline} />

      {/* Key Steps */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-[#0A1628] mb-4">🚀 Key Launch Steps</h3>
        <ol className="space-y-3">
          {blueprint.keySteps.map((step, i) => (
            <li key={i} className="flex gap-3">
              <span className="flex-shrink-0 w-7 h-7 bg-[#C9A84C] text-white rounded-full text-sm font-bold flex items-center justify-center">{i + 1}</span>
              <span className="text-[#1A2236] pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Cost Estimate */}
      <Section title="💶 Cost Estimate" content={
        typeof blueprint.costEstimate === 'object'
          ? Object.entries(blueprint.costEstimate as Record<string, string>).map(([k, v]) => `${k}: ${v}`).join(' · ')
          : blueprint.costEstimate
      } />

      {/* Why Malta */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-[#0A1628] mb-4">🇲🇹 Why Malta</h3>
        <ul className="space-y-3">
          {blueprint.whyMalta.map((point, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[#16A34A] mt-0.5">✓</span>
              <span className="text-[#1A2236]">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Next Steps CTA */}
      <div className="bg-[#C9A84C]/10 border-2 border-[#C9A84C] rounded-2xl p-8 text-center">
        <p className="text-xl font-bold text-[#0A1628] mb-2">Your Blueprint is ready.</p>
        <p className="text-[#0A1628] mb-6">Your fund could be live in as little as {blueprint.timeline}.</p>
        <a
          href="https://calendly.com/altarius-group"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#0A1628] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#0A1628]/90 transition-colors mb-4"
        >
          Book your free 30-min strategy call →
        </a>
        <p className="text-sm text-gray-500 mt-2">{blueprint.nextSteps}</p>
      </div>

      {/* Download */}
      <Button
        onClick={onDownload}
        disabled={downloading}
        className="w-full bg-[#C9A84C] hover:bg-[#C9A84C]/90 text-white py-4 text-base font-semibold rounded-xl"
      >
        {downloading ? 'Generating PDF...' : '⬇ Download My Fund Blueprint PDF'}
      </Button>
    </div>
  )
}

function Section({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-[#0A1628] mb-3">{title}</h3>
      <p className="text-[#1A2236] leading-relaxed">{content}</p>
    </div>
  )
}
