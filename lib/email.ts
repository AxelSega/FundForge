import nodemailer from 'nodemailer'
import { LeadData } from './types'

function getTransporter() {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  })
}

export async function sendInternalAlert(lead: LeadData) {
  const { name, email, phone, company, answers, blueprint, flowType } = lead
  const firstName = name.split(' ')[0]
  const strategyLabel = answers?.strategy ?? blueprint.extractedProfile?.strategy ?? 'N/A'
  const aumLabel = answers?.aum ?? blueprint.extractedProfile?.aum ?? 'N/A'

  const transporter = getTransporter()
  const result = await transporter.sendMail({
    from: `"FundForge" <${process.env.GMAIL_USER}>`,
    to: process.env.ALTARIUS_NOTIFY_EMAIL,
    subject: `🚀 New FundForge Lead — ${firstName} — ${strategyLabel} Fund — ${aumLabel}`,
    html: `
      <h2>New FundForge Lead</h2>
      <p>A new prospect has completed the FundForge diagnostic.</p>
      <h3>Contact</h3>
      <ul>
        <li><strong>Name:</strong> ${name}</li>
        <li><strong>Email:</strong> ${email}</li>
        <li><strong>Phone:</strong> ${phone ?? 'N/A'}</li>
        <li><strong>Company:</strong> ${company ?? 'N/A'}</li>
      </ul>
      <h3>Diagnostic Profile (${flowType})</h3>
      <ul>
        <li><strong>Strategy:</strong> ${answers?.strategy ?? 'extracted from deck'}</li>
        <li><strong>Target AUM:</strong> ${answers?.aum ?? 'extracted from deck'}</li>
        <li><strong>Investor Type:</strong> ${answers?.investorType ?? 'extracted from deck'}</li>
        <li><strong>Geography:</strong> ${answers?.geography ?? 'extracted from deck'}</li>
        <li><strong>Timeline:</strong> ${answers?.timeline ?? 'extracted from deck'}</li>
        <li><strong>Situation:</strong> ${answers?.situation ?? 'extracted from deck'}</li>
        <li><strong>Regulatory:</strong> ${answers?.regulatory ?? 'extracted from deck'}</li>
      </ul>
      <h3>📋 Full Fund Blueprint</h3>
      <table width="100%" cellpadding="12" cellspacing="0" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;">
        <tr style="background:#0A1628;color:#fff;">
          <td colspan="2" style="padding:12px 16px;font-size:16px;font-weight:bold;">Fund Blueprint — ${name}</td>
        </tr>
        <tr style="background:#f8f9fc;">
          <td style="padding:10px 16px;font-weight:bold;color:#0A1628;border-bottom:1px solid #e2e8f0;width:30%;">🏛️ Recommended Structure</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e2e8f0;">${blueprint.recommendedStructure}</td>
        </tr>
        <tr>
          <td style="padding:10px 16px;font-weight:bold;color:#0A1628;border-bottom:1px solid #e2e8f0;">📋 Regulatory Pathway</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e2e8f0;">${blueprint.regulatoryPathway}</td>
        </tr>
        <tr style="background:#f8f9fc;">
          <td style="padding:10px 16px;font-weight:bold;color:#0A1628;border-bottom:1px solid #e2e8f0;">📅 Timeline</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e2e8f0;">${blueprint.timeline}</td>
        </tr>
        <tr>
          <td style="padding:10px 16px;font-weight:bold;color:#0A1628;border-bottom:1px solid #e2e8f0;">🚀 Key Launch Steps</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e2e8f0;"><ol style="margin:0;padding-left:20px;">${blueprint.keySteps.map(s => `<li style="margin-bottom:4px;">${s}</li>`).join('')}</ol></td>
        </tr>
        <tr style="background:#f8f9fc;">
          <td style="padding:10px 16px;font-weight:bold;color:#0A1628;border-bottom:1px solid #e2e8f0;">💶 Cost Estimate</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e2e8f0;">${typeof blueprint.costEstimate === 'object' ? Object.entries(blueprint.costEstimate).map(([k,v]) => `<strong>${k}:</strong> ${v}`).join('<br/>') : blueprint.costEstimate}</td>
        </tr>
        <tr>
          <td style="padding:10px 16px;font-weight:bold;color:#0A1628;border-bottom:1px solid #e2e8f0;">🇲🇹 Why Malta</td>
          <td style="padding:10px 16px;border-bottom:1px solid #e2e8f0;"><ul style="margin:0;padding-left:20px;">${blueprint.whyMalta.map(p => `<li style="margin-bottom:4px;">${p}</li>`).join('')}</ul></td>
        </tr>
        <tr style="background:#fff3cd;">
          <td style="padding:10px 16px;font-weight:bold;color:#0A1628;">⚡ Next Steps</td>
          <td style="padding:10px 16px;">${blueprint.nextSteps}</td>
        </tr>
      </table>
      <br/>
      <p style="color:#e53e3e;font-weight:bold;">⏱ Respond within 2 hours to maximize conversion.</p>
    `,
  })

  console.log('Internal alert sent:', result.messageId)
  return result
}

export async function sendBlueprintToProspect(lead: LeadData) {
  const transporter = getTransporter()
  const firstName = lead.name.split(' ')[0]
  const calendlyLink = 'https://calendly.com/altarius-group'

  const result = await transporter.sendMail({
    from: `"Altarius Group" <${process.env.GMAIL_USER}>`,
    to: lead.email,
    subject: 'Your Altarius Fund Blueprint is ready 🇲🇹',
    html: `
      <p>Hi ${firstName},</p>
      <p>Your personalized Fund Blueprint is ready.</p>
      <p>Based on your profile, we recommend a <strong>${lead.blueprint.recommendedStructure}</strong> — which means you could have your fund live in as little as <strong>${lead.blueprint.timeline}</strong>.</p>
      <p>Our team at Altarius will reach out shortly to walk you through the next steps.</p>
      <p>In the meantime, feel free to book a 30-min call directly:<br/>
      <a href="${calendlyLink}">→ Schedule a call</a></p>
      <br/>
      <p>Best regards,<br/>
      <strong>The Altarius Team</strong><br/>
      Malta | AIFM | CASP MiCA</p>
    `,
  })

  console.log('Prospect email sent:', result.messageId)
  return result
}
