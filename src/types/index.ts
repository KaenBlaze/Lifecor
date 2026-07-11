export interface Beneficiary {
  id: string
  name: string
  relationship: string
  type: 'primary' | 'contingent'
  allocation: number
  dob?: string
}

export interface ActivityItem {
  id: string
  type: 'payment' | 'beneficiary' | 'jessica' | 'profile' | 'policy' | 'coverage'
  title: string
  description: string
  timestamp: string
  confirmationId?: string
}

export interface PaymentRecord {
  id: string
  date: string
  amount: number
  method: string
  status: 'paid' | 'failed' | 'refunded'
}

export interface Policy {
  policyNumber: string
  product: string
  faceAmount: number
  monthlyPremium: number
  termLength: number
  issueDate: string
  status: 'Active' | 'Cancelled' | 'Pending'
  issueType: string
  paymentMode: string
  benefits: string
}

export interface UserProfile {
  name: string
  email: string
  phone: string
  dob: string
  address: string
  city: string
  state: string
  zip: string
  age: number
  gender: string
  tobacco: boolean
}

export interface PaymentMethod {
  type: 'card' | 'bank'
  last4: string
  brand: string
  autopay: boolean
  nextPaymentDate: string
  nextPaymentAmount: number
}

export interface JessicaMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
  actionTaken?: string
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}

export type UnderwritingOutcome = 'approved' | 'modified' | 'referred' | 'declined'

export interface UnderwritingCheck {
  name: string
  status: 'passed' | 'review' | 'flagged'
}

export interface UnderwritingDecision {
  outcome: UnderwritingOutcome
  headline: string
  summary: string
  checks: UnderwritingCheck[]
  premiumMultiplier: number
  benefits: string
  issueType: string
  flaggedReason?: string
  alternative?: string
}
