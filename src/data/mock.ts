import type {
  ActivityItem,
  Beneficiary,
  PaymentMethod,
  PaymentRecord,
  Policy,
  UnderwritingCheck,
  UnderwritingDecision,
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

export const UNDERWRITING_CHECKS: UnderwritingCheck[] = [
  { name: 'Identity Verification', status: 'passed' },
  { name: 'Prescription History', status: 'passed' },
  { name: 'MIB Check', status: 'passed' },
  { name: 'Motor Vehicle Record', status: 'passed' },
  { name: 'Fraud Screening', status: 'passed' },
  { name: 'Eligibility Rules', status: 'review' },
]

// Severity of a "yes" answer to each HEALTH_QUESTIONS entry (same order).
// Priority when multiple are flagged: decline > refer > modify.
const QUESTION_SEVERITY: Array<'refer' | 'modify' | 'decline'> = [
  'refer', // cancer in past 5 years
  'refer', // heart disease / attack / stroke
  'modify', // mental health hospitalization
  'modify', // insulin-dependent diabetes
  'decline', // HIV / AIDS
  'decline', // illegal drug / Rx abuse
  'modify', // on disability / unable to work
  'refer', // declined for insurance in past 12 months
]

function withChecks(
  overrides: Record<string, UnderwritingCheck['status']>,
): UnderwritingCheck[] {
  return UNDERWRITING_CHECKS.map((c) => ({ ...c, status: overrides[c.name] ?? c.status }))
}

// Mock underwriting engine. Turns the health questionnaire into one of four
// scripted outcomes so the demo can show more than a guaranteed approval.
export function evaluateUnderwriting(answers: boolean[]): UnderwritingDecision {
  const flagged = answers.map((a, i) => (a ? i : -1)).filter((i) => i >= 0)
  const firstWith = (sev: (typeof QUESTION_SEVERITY)[number]) =>
    flagged.find((i) => QUESTION_SEVERITY[i] === sev)

  const declineIdx = firstWith('decline')
  if (declineIdx !== undefined) {
    return {
      outcome: 'declined',
      headline: 'Unable to Approve',
      summary:
        "Based on your responses, we're unable to offer this policy today. This isn't necessarily final — our team can review supporting records, and you may qualify for a Final Expense policy with simplified eligibility.",
      checks: withChecks({ 'Prescription History': 'flagged', 'Eligibility Rules': 'flagged' }),
      premiumMultiplier: 1,
      benefits: 'Level Benefit',
      issueType: 'Simplified',
      flaggedReason: HEALTH_QUESTIONS[declineIdx],
      alternative: 'Final Expense',
    }
  }

  const referIdx = firstWith('refer')
  if (referIdx !== undefined) {
    return {
      outcome: 'referred',
      headline: 'Referred to Underwriting',
      summary:
        "Your application looks promising but needs a closer look from a licensed underwriter. No action is needed right now — we'll follow up within 24–48 hours with a decision.",
      checks: withChecks({ 'MIB Check': 'review', 'Eligibility Rules': 'flagged' }),
      premiumMultiplier: 1,
      benefits: 'Level Benefit',
      issueType: 'Simplified',
      flaggedReason: HEALTH_QUESTIONS[referIdx],
    }
  }

  const modifyIdx = firstWith('modify')
  if (modifyIdx !== undefined) {
    return {
      outcome: 'modified',
      headline: 'Approved with Modifications',
      summary:
        "You're approved with an adjusted offer. Based on your health profile this policy is issued with a graded benefit and a modified premium. Your rate still locks at issue and never increases.",
      checks: withChecks({ 'Prescription History': 'review', 'Eligibility Rules': 'review' }),
      premiumMultiplier: 1.35,
      benefits: 'Graded Benefit',
      issueType: 'Simplified (Graded)',
      flaggedReason: HEALTH_QUESTIONS[modifyIdx],
    }
  }

  return {
    outcome: 'approved',
    headline: 'Instantly Eligible',
    summary:
      'Your application passed all automated checks. You are approved at your quoted rate with a level death benefit.',
    checks: UNDERWRITING_CHECKS,
    premiumMultiplier: 1,
    benefits: 'Level Benefit',
    issueType: 'Simplified',
  }
}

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
