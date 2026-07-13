import type {
  ActivityItem,
  Beneficiary,
  Claim,
  PaymentMethod,
  PaymentRecord,
  Policy,
  PolicyDocument,
  UserProfile,
} from '@/types'

export const DEMO_USER: UserProfile = {
  name: 'John Doe',
  email: 'john.doe@email.com',
  phone: '(512) 555-0142',
  dob: '1990-03-15',
  address: '1247 Oak Valley Drive',
  city: 'Austin',
  state: 'Texas',
  zip: '78701',
  age: 35,
  gender: 'male',
  tobacco: false,
}

export const DEMO_POLICY: Policy = {
  policyNumber: 'POL-1001',
  product: 'Simplified Issue Life',
  faceAmount: 500000,
  monthlyPremium: 25.22,
  termLength: 20,
  issueDate: '2025-01-15',
  status: 'Active',
  issueType: 'Simplified',
  paymentMode: 'Monthly',
  benefits: 'Level Benefit',
}

export const DEMO_BENEFICIARIES: Beneficiary[] = [
  {
    id: 'ben-1',
    name: 'Jane Doe',
    relationship: 'Spouse',
    type: 'primary',
    allocation: 100,
    dob: '1990-06-14',
    email: 'jane.doe@email.com',
    phone: '(512) 555-0102',
    ssnLast4: '1234',
    address: '1247 Oak Valley Drive, Austin, TX 78701',
    note: 'Preferred contact via text.',
  },
]

export const DEMO_PAYMENT_METHOD: PaymentMethod = {
  type: 'card',
  last4: '4242',
  brand: 'Visa',
  autopay: true,
  nextPaymentDate: '2026-08-01',
  nextPaymentAmount: 25.22,
}

export const DEMO_PAYMENT_HISTORY: PaymentRecord[] = [
  { id: 'p1', date: '2026-07-01', amount: 25.22, method: 'Visa ••4242', status: 'paid' },
  { id: 'p2', date: '2026-06-01', amount: 25.22, method: 'Visa ••4242', status: 'paid' },
  { id: 'p3', date: '2026-05-01', amount: 25.22, method: 'Visa ••4242', status: 'paid' },
  { id: 'p4', date: '2026-04-01', amount: 25.22, method: 'Visa ••4242', status: 'paid' },
  { id: 'p5', date: '2026-03-01', amount: 25.22, method: 'Visa ••4242', status: 'paid' },
]

export const INITIAL_ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    type: 'payment',
    title: 'Payment processed',
    description: '$25.22 monthly premium paid via Visa ••4242',
    timestamp: '2026-07-01T09:14:00',
    confirmationId: 'PAY-78291',
  },
  {
    id: 'act-2',
    type: 'policy',
    title: 'Policy issued',
    description: 'POL-1001: $500,000 Simplified Issue Life coverage activated',
    timestamp: '2025-01-15T14:30:00',
    confirmationId: 'POL-1001',
  },
  {
    id: 'act-3',
    type: 'beneficiary',
    title: 'Beneficiary designated',
    description: 'Jane Doe added as primary beneficiary (100%)',
    timestamp: '2025-01-15T14:22:00',
    confirmationId: 'BEN-4401',
  },
]

export const HEALTH_QUESTIONS = [
  'Have you been diagnosed with or treated for cancer in the past 5 years?',
  'Do you have a history of heart disease, heart attack, or stroke?',
  'Have you been hospitalized for mental health in the past 2 years?',
  'Do you have diabetes requiring insulin?',
  'Have you tested positive for HIV/AIDS?',
  'Do you use illegal drugs or abuse prescription medication?',
  'Are you currently on disability or unable to work?',
  'Have you been declined for life insurance in the past 12 months?',
]

export const DEMO_DOCUMENTS: PolicyDocument[] = [
  { id: 'doc-1', name: 'Policy Contract POL-1001', category: 'Policy', date: '2025-01-15', size: '412 KB' },
  { id: 'doc-2', name: 'Coverage Summary', category: 'Policy', date: '2025-01-15', size: '96 KB' },
  { id: 'doc-3', name: 'Beneficiary Designation', category: 'Policy', date: '2025-01-15', size: '58 KB' },
  { id: 'doc-4', name: 'July 2026 Premium Receipt', category: 'Billing', date: '2026-07-01', size: '41 KB' },
  { id: 'doc-5', name: 'June 2026 Premium Receipt', category: 'Billing', date: '2026-06-01', size: '41 KB' },
  { id: 'doc-6', name: '2025 Tax Statement (1099)', category: 'Tax', date: '2026-01-31', size: '72 KB' },
  { id: 'doc-7', name: 'Annual Privacy Notice', category: 'Notices', date: '2026-01-05', size: '120 KB' },
]

export const DEMO_CLAIMS: Claim[] = []

// ── Coverage calculator ──────────────────────────────────────────────
export interface CoverageNeedInputs {
  annualIncome: number
  yearsToReplace: number
  mortgageBalance: number
  otherDebts: number
  educationExpenses: number
  finalExpenses: number
}

export interface CoverageOffsetInputs {
  existingLife: number
  employerCoverage: number
  savings: number
  investments: number
  otherProtection: number
}

export const DEFAULT_NEED_INPUTS: CoverageNeedInputs = {
  annualIncome: 85000,
  yearsToReplace: 10,
  mortgageBalance: 240000,
  otherDebts: 18000,
  educationExpenses: 120000,
  finalExpenses: 15000,
}

export const DEFAULT_OFFSET_INPUTS: CoverageOffsetInputs = {
  existingLife: 0,
  employerCoverage: 50000,
  savings: 25000,
  investments: 40000,
  otherProtection: 0,
}

export function calculateCoverageNeed(
  needs: CoverageNeedInputs,
  offsets: CoverageOffsetInputs,
): { gross: number; offsets: number; recommended: number; low: number; high: number } {
  const gross =
    needs.annualIncome * needs.yearsToReplace +
    needs.mortgageBalance +
    needs.otherDebts +
    needs.educationExpenses +
    needs.finalExpenses
  const totalOffsets =
    offsets.existingLife +
    offsets.employerCoverage +
    offsets.savings +
    offsets.investments +
    offsets.otherProtection
  const need = Math.max(0, gross - totalOffsets)
  const recommended = Math.round(need / 50000) * 50000
  return {
    gross,
    offsets: totalOffsets,
    recommended,
    low: Math.max(100000, Math.round((need * 0.9) / 50000) * 50000),
    high: Math.round((need * 1.1) / 50000) * 50000,
  }
}

export function suggestTermLength(age: number): number {
  // Cover the working years - roughly to age 65, snapped to 10/20/30.
  const yearsToRetirement = Math.max(10, 65 - age)
  if (yearsToRetirement >= 28) return 30
  if (yearsToRetirement >= 18) return 20
  return 10
}

// ── Coverage goals / products (application step 1) ────────────────────
export const COVERAGE_GOALS = [
  {
    key: 'income',
    label: 'Replace my income',
    description: 'Protect your family’s day-to-day living if your paycheck disappears.',
    product: 'Simplified Issue Life',
  },
  {
    key: 'mortgage',
    label: 'Pay off the mortgage',
    description: 'Make sure the home is covered so your family can stay in it.',
    product: 'Mortgage Protection',
  },
  {
    key: 'family',
    label: 'Protect my family’s future',
    description: 'Cover childcare, education, and everyday expenses for years to come.',
    product: 'Simplified Issue Life',
  },
  {
    key: 'final',
    label: 'Cover final expenses',
    description: 'Take care of funeral and end-of-life costs without burdening loved ones.',
    product: 'Final Expense',
  },
] as const

// ── Health & lifestyle questionnaire (one question per screen) ────────
export type HealthKind = 'yesno' | 'text' | 'number' | 'choice' | 'measure'

export interface HealthQuestion {
  id: string
  section: string
  prompt: string
  help?: string
  kind: HealthKind
  options?: string[]
  placeholder?: string
  /** Follow-up screens shown only when a yes/no question is answered "yes". */
  followUps?: HealthQuestion[]
}

const S_BASICS = 'Basics'
const S_CARE = 'Medical care'
const S_CONDITIONS = 'Health conditions'
const S_EVENTS = 'Recent medical events'
const S_LIFE = 'Lifestyle'
const S_INS = 'Insurance history'

/** Single optional detail follow-up (keeps total screens under 40). */
function detailFollowUp(id: string, section: string, prompt = 'Please provide a brief explanation.'): HealthQuestion[] {
  return [{ id: `${id}-detail`, section, kind: 'text', prompt, placeholder: 'Brief description' }]
}

/**
 * Simplified-issue questionnaire.
 * Base count is mid-30s; adaptive follow-ups are limited so total never exceeds 39.
 */
export const HEALTH_FLOW: HealthQuestion[] = [
  // Basics (3)
  { id: 'height', section: S_BASICS, kind: 'measure', prompt: 'What is your height and weight?', help: 'Used to confirm your rate class.' },
  {
    id: 'tobacco',
    section: S_BASICS,
    kind: 'yesno',
    prompt: 'Have you used tobacco or nicotine in the past 12 months?',
    followUps: detailFollowUp('tobacco', S_BASICS, 'What type of product, and when did you last use it?'),
  },
  { id: 'alcohol', section: S_BASICS, kind: 'choice', prompt: 'How often do you drink alcohol?', options: ['Never', 'Socially / occasionally', 'Weekly', 'Daily'] },

  // Medical care (3)
  {
    id: 'medications',
    section: S_CARE,
    kind: 'yesno',
    prompt: 'Are you currently taking any prescription medications?',
    followUps: detailFollowUp('medications', S_CARE, 'Please list your current medications.'),
  },
  { id: 'physician', section: S_CARE, kind: 'text', prompt: 'Who is your primary physician?', placeholder: 'Name and clinic (or “none”)' },
  { id: 'last-visit', section: S_CARE, kind: 'choice', prompt: 'When did you last see a doctor?', options: ['Within the past year', '1–2 years ago', '2–5 years ago', 'More than 5 years ago'] },

  // Conditions (10) - yes/no only; no per-condition follow-up chain
  { id: 'cancer', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you ever been diagnosed with or treated for cancer?' },
  { id: 'heart', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you ever had heart disease, a heart attack, or a stroke?' },
  { id: 'diabetes', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you been diagnosed with diabetes?' },
  { id: 'blood-pressure', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you been diagnosed with high blood pressure?' },
  { id: 'organ', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you been diagnosed with a lung, kidney, or liver disease?' },
  { id: 'neurological', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you been diagnosed with a neurological condition (e.g. epilepsy, MS, Parkinson’s)?' },
  { id: 'mental-health', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you been treated for a mental-health condition?' },
  { id: 'hiv', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you ever tested positive for HIV/AIDS?' },
  { id: 'sleep', section: S_CONDITIONS, kind: 'yesno', prompt: 'Have you been diagnosed with a sleep disorder (e.g. sleep apnea)?' },
  { id: 'other-chronic', section: S_CONDITIONS, kind: 'yesno', prompt: 'Do you have any other chronic condition not already mentioned?' },

  // Recent events (6)
  {
    id: 'hospitalization',
    section: S_EVENTS,
    kind: 'yesno',
    prompt: 'Have you been hospitalized in the past 2 years?',
    followUps: detailFollowUp('hospitalization', S_EVENTS, 'When were you hospitalized, and why?'),
  },
  { id: 'surgery', section: S_EVENTS, kind: 'yesno', prompt: 'Have you had surgery in the past 5 years?' },
  { id: 'abnormal-test', section: S_EVENTS, kind: 'yesno', prompt: 'Have you had any abnormal test or lab result?' },
  { id: 'pending-test', section: S_EVENTS, kind: 'yesno', prompt: 'Are you awaiting the results of any test or procedure?' },
  { id: 'specialist', section: S_EVENTS, kind: 'yesno', prompt: 'Have you been referred to a specialist in the past 12 months?' },
  { id: 'recommended-procedure', section: S_EVENTS, kind: 'yesno', prompt: 'Has a doctor recommended a procedure you have not yet completed?' },

  // Lifestyle (8)
  { id: 'substance', section: S_LIFE, kind: 'yesno', prompt: 'Have you ever received treatment for alcohol or substance use?' },
  { id: 'dui', section: S_LIFE, kind: 'yesno', prompt: 'Have you had a DUI or major driving violation in the past 5 years?' },
  { id: 'occupation', section: S_LIFE, kind: 'yesno', prompt: 'Do you work in a hazardous occupation (e.g. mining, offshore, roofing)?' },
  { id: 'aviation', section: S_LIFE, kind: 'yesno', prompt: 'Do you pilot or fly in private (non-commercial) aircraft?' },
  { id: 'scuba', section: S_LIFE, kind: 'yesno', prompt: 'Do you scuba dive?' },
  { id: 'climbing', section: S_LIFE, kind: 'yesno', prompt: 'Do you participate in mountain or rock climbing?' },
  { id: 'racing', section: S_LIFE, kind: 'yesno', prompt: 'Do you participate in auto, motorcycle, or boat racing?' },
  { id: 'travel', section: S_LIFE, kind: 'yesno', prompt: 'Do you plan to travel to high-risk foreign regions in the next 12 months?' },

  // Insurance history (2)
  {
    id: 'prior-decline',
    section: S_INS,
    kind: 'yesno',
    prompt: 'Have you ever been declined, postponed, rated, modified, or cancelled for life insurance?',
    followUps: detailFollowUp('prior-decline', S_INS, 'Please provide carrier, year, and outcome.'),
  },
  { id: 'pending-apps', section: S_INS, kind: 'yesno', prompt: 'Do you have any other life-insurance applications currently pending?' },
]


// Authorizations & disclosures (application step 7)
export const AUTHORIZATIONS = [
  { id: 'mib', label: 'MIB, Inc. authorization', description: 'Permit Lifecor to share and obtain information through MIB for underwriting and claims.' },
  { id: 'rx', label: 'Prescription-history authorization', description: 'Allow retrieval of your prescription history to speed up your decision.' },
  { id: 'identity', label: 'Identity & fraud verification', description: 'Authorize identity and fraud checks against consumer-reporting databases.' },
  { id: 'medical', label: 'Medical-record authorization', description: 'Permit Lifecor to request records from your providers if needed.' },
  { id: 'hipaa', label: 'HIPAA authorization', description: 'Authorize the use and disclosure of protected health information for this application.' },
  { id: 'edelivery', label: 'Electronic delivery consent', description: 'Agree to receive policy documents and notices electronically.' },
  { id: 'state', label: 'State-specific disclosures', description: 'Acknowledge the disclosures required in your state of residence.' },
  { id: 'fraud-notice', label: 'Fraud notice', description: 'Acknowledge the fraud warning applicable to insurance applications.' },
  { id: 'replacement', label: 'Replacement notice', description: 'Confirm whether this policy replaces existing coverage.' },
] as const

export const UNDERWRITING_CHECKS = [
  { name: 'Identity Verification', status: 'passed' as const },
  { name: 'Prescription History', status: 'passed' as const },
  { name: 'MIB Check', status: 'passed' as const },
  { name: 'Motor Vehicle Record', status: 'passed' as const },
  { name: 'Fraud Screening', status: 'passed' as const },
  { name: 'Eligibility Rules', status: 'review' as const },
]

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays < 1) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 30) return `${diffDays} days ago`
  return formatDate(dateStr)
}

export function calculatePremium(coverage: number, age: number, tobacco: boolean): number {
  // Demo anchor: $500K at age 35, non-tobacco = $25.22/mo (locked rate)
  const anchorCoverage = 500000
  const anchorAge = 35
  const anchorPremium = 25.22
  const coverageFactor = coverage / anchorCoverage
  const ageFactor = 1 + (age - anchorAge) * 0.025
  const tobaccoFactor = tobacco ? 1.8 : 1
  return (
    Math.round(anchorPremium * coverageFactor * ageFactor * tobaccoFactor * 100) / 100
  )
}

export function calculateCoverageFromPremium(premium: number, age: number, tobacco: boolean): number {
  const anchorCoverage = 500000
  const anchorAge = 35
  const anchorPremium = 25.22
  const ageFactor = 1 + (age - anchorAge) * 0.025
  const tobaccoFactor = tobacco ? 1.8 : 1
  const raw = (premium * anchorCoverage) / (anchorPremium * ageFactor * tobaccoFactor)
  const rounded = Math.round(raw / 50000) * 50000
  return Math.min(1000000, Math.max(100000, rounded))
}
