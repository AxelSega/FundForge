import { create } from 'zustand'
import { BlueprintData, QuestionnaireAnswers } from './types'

interface LeadInfo {
  name: string
  email: string
  phone?: string
  company?: string
}

interface FundForgeStore {
  answers: QuestionnaireAnswers
  lead: LeadInfo
  currentStep: number
  flowType: 'questionnaire' | 'upload' | null
  uploadedFileUrl: string | null
  deckComment: string
  blueprint: BlueprintData | null
  isGenerating: boolean

  setAnswer: (key: keyof QuestionnaireAnswers, value: string) => void
  setLead: (lead: LeadInfo) => void
  setBlueprint: (data: BlueprintData) => void
  setFlowType: (type: 'questionnaire' | 'upload') => void
  setUploadedFileUrl: (url: string) => void
  setDeckComment: (comment: string) => void
  setIsGenerating: (val: boolean) => void
  nextStep: () => void
  reset: () => void
}

const defaultAnswers: QuestionnaireAnswers = {
  strategy: null,
  aum: null,
  investorType: null,
  geography: null,
  timeline: null,
  situation: null,
  regulatory: null,
}

export const useFundForgeStore = create<FundForgeStore>((set) => ({
  answers: { ...defaultAnswers },
  lead: { name: '', email: '' },
  currentStep: 0,
  flowType: null,
  uploadedFileUrl: null,
  deckComment: '',
  blueprint: null,
  isGenerating: false,

  setAnswer: (key, value) =>
    set((state) => ({ answers: { ...state.answers, [key]: value } })),

  setLead: (lead) => set({ lead }),

  setBlueprint: (data) => set({ blueprint: data }),

  setFlowType: (type) => set({ flowType: type }),

  setUploadedFileUrl: (url) => set({ uploadedFileUrl: url }),

  setDeckComment: (comment) => set({ deckComment: comment }),

  setIsGenerating: (val) => set({ isGenerating: val }),

  nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),

  reset: () =>
    set({
      answers: { ...defaultAnswers },
      lead: { name: '', email: '' },
      currentStep: 0,
      flowType: null,
      uploadedFileUrl: null,
      deckComment: '',
      blueprint: null,
      isGenerating: false,
    }),
}))
