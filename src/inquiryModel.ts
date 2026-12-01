import type { Family } from './media'

export const profiles = ['professional', 'private'] as const
export const activities = ['garden', 'wholesale', 'landscaping', 'other'] as const
export const reasons = ['quote', 'availability', 'terms', 'visit', 'other'] as const
export const channels = ['email', 'phone'] as const

export type Profile = (typeof profiles)[number]
export type Activity = (typeof activities)[number]
export type Reason = (typeof reasons)[number]
export type Channel = (typeof channels)[number]
export type Interest = Family | 'undecided'
export type Step = 1 | 2 | 3

export type InquiryDraft = {
  profile: Profile | ''
  activity: Activity | ''
  company: string
  reason: Reason | ''
  families: Interest[]
  destination: string
  description: string
  contactName: string
  email: string
  channel: Channel | ''
  phone: string
}

export type InquiryEntry = { activity?: Activity; family?: Family; reason?: Reason; description?: string }
export type Field = keyof InquiryDraft
export type ErrorCode = 'required' | 'email' | 'phone'
export type Issue = { field: Field; code: ErrorCode }

export const emptyDraft: InquiryDraft = {
  profile: '',
  activity: '',
  company: '',
  reason: '',
  families: [],
  destination: '',
  description: '',
  contactName: '',
  email: '',
  channel: '',
  phone: '',
}

export function updateDraft(draft: InquiryDraft, changes: Partial<InquiryDraft>): InquiryDraft {
  const next = { ...draft, ...changes }
  if (next.profile !== 'professional') {
    next.activity = ''
    next.company = ''
    if (next.reason === 'terms') next.reason = ''
  }
  if (next.channel !== 'phone') next.phone = ''
  return next
}

export function applyEntry(draft: InquiryDraft, entry: InquiryEntry): InquiryDraft {
  return updateDraft(draft, {
    ...(entry.activity && { profile: 'professional', activity: entry.activity }),
    ...(entry.family && { families: [entry.family] }),
    ...(entry.reason && { reason: entry.reason }),
    ...(entry.description && { description: entry.description }),
  })
}

export function toggleInterest(interests: Interest[], choice: Interest): Interest[] {
  if (interests.includes(choice)) return interests.filter((interest) => interest !== choice)
  if (choice === 'undecided') return [choice]
  return [...interests.filter((interest) => interest !== 'undecided'), choice]
}

export function validateStep(draft: InquiryDraft, step: Step): Issue[] {
  const issues: Issue[] = []
  const requireField = (field: Field) => {
    const value = draft[field]
    const missing = typeof value === 'string' ? !value.trim() : value.length === 0
    if (missing) issues.push({ field, code: 'required' })
  }

  if (step === 1) {
    requireField('profile')
    if (draft.profile === 'professional') {
      requireField('activity')
      requireField('company')
    }
  }
  if (step === 2) {
    requireField('reason')
    requireField('families')
    requireField('destination')
    requireField('description')
  }
  if (step === 3) {
    requireField('contactName')
    const email = draft.email.trim()
    if (!email) requireField('email')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) issues.push({ field: 'email', code: 'email' })

    requireField('channel')
    if (draft.channel === 'phone') {
      const phone = draft.phone.trim()
      if (!phone) requireField('phone')
      else if (!/^\+?[\d\s().-]+$/.test(phone) || phone.replace(/\D/g, '').length < 6) {
        issues.push({ field: 'phone', code: 'phone' })
      }
    }
  }
  return issues
}
