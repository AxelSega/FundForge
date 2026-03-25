import { NextRequest, NextResponse } from 'next/server'
import { analyzeQuestionnaire } from '@/lib/claude'
import { QuestionnaireAnswers } from '@/lib/types'

export async function POST(req: NextRequest) {
  try {
    const { answers }: { answers: QuestionnaireAnswers } = await req.json()
    const blueprint = await analyzeQuestionnaire(answers)
    return NextResponse.json({ blueprint })
  } catch (err) {
    console.error('analyze-questionnaire error:', err)
    return NextResponse.json({ error: 'Failed to generate blueprint' }, { status: 500 })
  }
}
