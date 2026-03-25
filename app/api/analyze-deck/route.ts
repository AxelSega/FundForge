import { NextRequest, NextResponse } from 'next/server'
import { analyzePitchDeck } from '@/lib/claude'
import { extractTextFromBuffer } from '@/lib/pdf-extract'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File
    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    const comment = (formData.get('comment') as string | null) ?? ''

    const buffer = Buffer.from(await file.arrayBuffer())
    const text = await extractTextFromBuffer(buffer, file.name)
    const blueprint = await analyzePitchDeck(text, comment)
    return NextResponse.json({ blueprint })
  } catch (err: any) {
    console.error('analyze-deck error:', err?.message ?? err)
    return NextResponse.json({ error: err?.message ?? 'Failed to analyze deck' }, { status: 500 })
  }
}
