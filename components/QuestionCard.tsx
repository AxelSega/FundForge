'use client'

interface Option {
  label: string
  value: string
}

interface QuestionCardProps {
  question: string
  options: Option[]
  selected: string | null
  onSelect: (value: string) => void
}

export default function QuestionCard({ question, options, selected, onSelect }: QuestionCardProps) {
  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-bold text-[#0A1628] mb-8 text-center">{question}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className={`p-6 rounded-xl border-2 text-left font-medium transition-all duration-200 hover:border-[#C9A84C] hover:shadow-md ${
              selected === opt.value
                ? 'border-[#C9A84C] bg-[#C9A84C]/10 text-[#0A1628]'
                : 'border-gray-200 bg-white text-[#1A2236]'
            }`}
          >
            <span className="text-lg leading-snug">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
