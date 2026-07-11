import type {
  ActivityItem,
  Beneficiary,
  PaymentMethod,
  PaymentRecord,
  Policy,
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
    relationship: 'Wife',
    type: 'primary',
    allocation: 100,
    dob: '1992-07-22',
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
