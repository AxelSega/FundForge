export interface QuestionnaireAnswers {
  strategy: string | null
  aum: string | null
  investorType: string | null
  geography: string | null
  timeline: string | null
  situation: string | null
  regulatory: string | null
}

export interface BlueprintData {
  extractedProfile?: {
    strategy: string
    aum: string
    investorType: string
    geography: string
    isCrypto: boolean
  }
  recommendedStructure: string
  regulatoryPathway: string
  timeline: string
  keySteps: string[]
  costEstimate: string | Record<string, string>
  whyMalta: string[]
  nextSteps: string
}

export interface LeadData {
  name: string
  email: string
  phone?: string
  company?: string
  answers?: QuestionnaireAnswers
  blueprint: BlueprintData
  generatedAt: string
  flowType: 'questionnaire' | 'upload'
}
