import Anthropic from '@anthropic-ai/sdk'
import { BlueprintData, QuestionnaireAnswers } from './types'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function analyzeQuestionnaire(answers: QuestionnaireAnswers): Promise<BlueprintData> {
  const prompt = `You are an expert fund structuring advisor at Altarius Group, a licensed AIFM and CASP MiCA operator based in Malta, regulated by the MFSA.

Based on the following diagnostic answers from a prospect, generate a professional Fund Blueprint with these sections:

1. RECOMMENDED STRUCTURE — The ideal Malta fund structure for this investor (NAIF, PIF, AIF, SICAV, VFA fund, etc.) with 2-3 sentences explaining why.
2. REGULATORY PATHWAY — Which licenses/frameworks apply (AIFM Directive, VFA Act, MiCA, etc.) and key compliance points.
3. TIMELINE — A realistic launch timeline. If NAIF is applicable, highlight the 10-day notification track.
4. KEY LAUNCH STEPS — 5 numbered steps from "Day 1" to "Fund Live."
5. COST ESTIMATE — Approximate ranges for setup costs and annual running costs (speak in ranges, not exact figures).
6. WHY MALTA — 3 specific advantages of Malta for this fund profile (tax, regulatory speed, EU passporting, crypto-friendly VFA framework, etc.).
7. NEXT STEPS — A warm call to action: "Book a 30-min call with the Altarius team to finalize your structure."

Prospect answers:
- Strategy: ${answers.strategy}
- Target AUM: ${answers.aum}
- Investor type: ${answers.investorType}
- Geography: ${answers.geography}
- Timeline: ${answers.timeline}
- Current situation: ${answers.situation}
- Regulatory needs: ${answers.regulatory}

Format your response as structured JSON with keys: recommendedStructure, regulatoryPathway, timeline, keySteps (array of 5 strings), costEstimate, whyMalta (array of 3 strings), nextSteps.

Be specific, professional, and optimistic. Never say "it depends" without following up with the most likely answer.`

  const message = await client.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 2000,
    messages: [{ role: 'user', content: prompt }],
  })

  const text = message.content[0].type === 'text' ? message.content[0].text : ''
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('No JSON in Claude response')
  return JSON.parse(jsonMatch[0]) as BlueprintData
}

export async function analyzePitchDeck(extractedText: string, comment?: string): Promise<BlueprintData> {
  const commentSection = comment?.trim()
    ? `\n\nIMPORTANT — Additional context provided directly by the prospect (take this as priority over the deck if there is any conflict):\n"${comment.trim()}"\n`
    : ''

  // Truncate extracted text to keep total tokens manageable
  const truncatedText = extractedText.slice(0, 6000)

  const prompt = `You are an expert fund structuring advisor at Altarius Group. Analyze this pitch deck and return ONLY a compact JSON object — no markdown, no explanation, no extra text.
${commentSection}
Pitch deck content:
${truncatedText}

Return ONLY this JSON (be concise, max 2 sentences per field):
{"extractedProfile":{"strategy":"...","aum":"...","investorType":"...","geography":"...","isCrypto":false},"recommendedStructure":"...","regulatoryPathway":"...","timeline":"...","keySteps":["...","...","...","...","..."],"costEstimate":{"setup":"...","annual":"..."},"whyMalta":["...","...","..."],"nextSteps":"..."}`

  const message = await client.messages.create({
    model: 'claude-sonnet-4-5',
    max_tokens: 8192,
    messages: [{ role: 'user', content: prompt }],
  })

  const text = message.content[0].type === 'text' ? message.content[0].text : ''
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('No JSON in Claude response')
  return JSON.parse(jsonMatch[0]) as BlueprintData
}
