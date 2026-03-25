'use client'

import { useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useFundForgeStore } from '@/lib/store'

export default function FileUploader() {
  const router = useRouter()
  const { setFlowType, setBlueprint, setDeckComment } = useFundForgeStore()
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [comment, setComment] = useState('')

  async function processFile(file: File) {
    const allowedExt = ['.pdf', '.pptx', '.ppt']
    const ext = file.name.toLowerCase().slice(file.name.lastIndexOf('.'))

    if (!allowedExt.includes(ext)) {
      setError('Please upload a PDF or PPTX file.')
      return
    }

    if (file.size > 20 * 1024 * 1024) {
      setError('File too large. Max 20MB.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const formData = new FormData()
      formData.append('file', file)
      if (comment.trim()) formData.append('comment', comment.trim())

      const res = await fetch('/api/analyze-deck', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) throw new Error('Analysis failed')
      const data = await res.json()

      setFlowType('upload')
      setBlueprint(data.blueprint)
      setDeckComment(comment.trim())
      router.push('/contact')
    } catch {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) processFile(file)
  }, [])

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processFile(file)
  }

  return (
    <div className="w-full max-w-xl mx-auto space-y-4">
      {/* Optional context comment */}
      <div>
        <label className="block text-sm font-medium text-[#0A1628] mb-1">
          Additional context <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          disabled={loading}
          placeholder="e.g. This is a tokenization SPV, not a traditional fund. Target: crypto-native HNW investors in MENA."
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#0A1628] placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/50 disabled:opacity-50"
        />
        <p className="text-xs text-gray-400 mt-1">
          Helps our AI better understand your fund project if your deck is commercial or high-level.
        </p>
      </div>

      <label
        className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-10 bg-white cursor-pointer transition-colors ${
          dragging ? 'border-[#C9A84C] bg-[#C9A84C]/5' : 'border-[#C9A84C]/50 hover:bg-[#C9A84C]/5'
        } ${loading ? 'opacity-60 pointer-events-none' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <input
          type="file"
          accept=".pdf,.pptx,.ppt"
          className="hidden"
          onChange={onFileChange}
          disabled={loading}
        />
        {loading ? (
          <>
            <div className="w-10 h-10 border-4 border-[#C9A84C] border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-[#0A1628] font-semibold text-lg">Analyzing your deck...</p>
            <p className="text-gray-500 text-sm mt-1">This takes about 15 seconds</p>
          </>
        ) : (
          <>
            <p className="text-4xl mb-4">📄</p>
            <p className="text-[#0A1628] font-semibold text-lg">Drop your file here</p>
            <p className="text-gray-500 text-sm mt-1">or click to browse</p>
            <p className="text-gray-400 text-xs mt-3">PDF or PPTX · Max 20MB</p>
          </>
        )}
      </label>
      {error && <p className="text-red-500 text-sm text-center mt-3">{error}</p>}
    </div>
  )
}
