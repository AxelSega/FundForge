import { NextRequest, NextResponse } from 'next/server'
import { sendInternalAlert, sendBlueprintToProspect } from '@/lib/email'
import { LeadData } from '@/lib/types'

export async function POST(req: NextRequest) {
  try {
    const { lead }: { lead: LeadData } = await req.json()
    const [alertResult, prospectResult] = await Promise.all([
      sendInternalAlert(lead),
      sendBlueprintToProspect(lead),
    ])
    console.log('Internal alert result:', JSON.stringify(alertResult))
    console.log('Prospect email result:', JSON.stringify(prospectResult))
    return NextResponse.json({ success: true, alertResult, prospectResult })
  } catch (err) {
    console.error('send-emails error:', err)
    return NextResponse.json({ error: 'Failed to send emails' }, { status: 500 })
  }
}
