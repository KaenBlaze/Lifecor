import {
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Lock,
  MessageCircle,
  Plus,
  XCircle,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'
import { Modal } from '@/components/ui/Modal'
import { useApp } from '@/context/AppContext'
import { formatCurrency, formatDate } from '@/data/mock'

const CANCEL_REASONS = [
  'Too expensive',
  'No longer need coverage',
  'Found a better rate',
  'Other',
]

export function MyCoveragePage() {
  const { policy, policies, cancelPolicy, addToast } = useApp()
  const navigate = useNavigate()
  const additionalPolicies = policies.filter((p) => p.policyNumber !== 'POL-1001')
  const [coveredOpen, setCoveredOpen] = useState(true)
  const [excludedOpen, setExcludedOpen] = useState(false)
  const [cancelStep, setCancelStep] = useState(0)
  const [cancelModal, setCancelModal] = useState(false)
  const [cancelReason, setCancelReason] = useState('')
  const [loading, setLoading] = useState(false)

  const termEndYear = new Date(policy.issueDate).getFullYear() + policy.termLength

  const handleCancel = async () => {
    if (cancelStep === 0) {
      setCancelStep(1)
      return
    }
    if (cancelStep === 1) {
      if (!cancelReason) {
        addToast('error', 'Please select a reason')
        return
      }
      setCancelStep(2)
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    cancelPolicy()
    setLoading(false)
    setCancelModal(false)
    setCancelStep(0)
    addToast('info', 'Your policy has been cancelled')
  }

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader title="My Coverage" description="Your policy details and documents." />

      <Card className="border-l-4 border-l-lifecor-navy">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-gray-500">Policy #{policy.policyNumber}</p>
            <h2 className="metric-value mt-1 text-gray-900">{policy.product}</h2>
          </div>
          <Badge status={policy.status} />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Face amount" value={formatCurrency(policy.faceAmount)} />
          <Stat label="Monthly premium" value={`${formatCurrency(policy.monthlyPremium)} locked`} highlight />
          <Stat label="Term length" value={`${policy.termLength} years`} />
          <Stat label="Issued" value={formatDate(policy.issueDate)} />
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg bg-orange-50 p-3">
          <Lock className="h-4 w-4 text-lifecor-orange" />
          <p className="text-sm text-gray-700">
            <strong>Your rate is locked.</strong> Issued at age-35 pricing, never increases.
          </p>
        </div>
      </Card>

      {additionalPolicies.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-900">Additional coverage</h3>
          {additionalPolicies.map((extra) => (
            <Card key={extra.policyNumber} className="border-l-4 border-l-lifecor-orange">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-500">Policy #{extra.policyNumber}</p>
                  <h2 className="mt-1 font-serif text-lg font-semibold text-gray-900">
                    {extra.product}
                  </h2>
                </div>
                <Badge status={extra.status} />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <Stat label="Face amount" value={formatCurrency(extra.faceAmount)} />
                <Stat
                  label="Monthly premium"
                  value={`${formatCurrency(extra.monthlyPremium)} locked`}
                  highlight
                />
                <Stat label="Issued" value={formatDate(extra.issueDate)} />
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <button
            onClick={() => setCoveredOpen(!coveredOpen)}
            className="flex w-full items-center justify-between"
          >
            <h3 className="font-semibold text-gray-900">What's covered</h3>
            {coveredOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {coveredOpen && (
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>• Level death benefit of {formatCurrency(policy.faceAmount)}</li>
              <li>• Coverage through December {termEndYear}</li>
              <li>• {policy.benefits}: full face amount from day one</li>
              <li>• 30-day free look period from issue date</li>
            </ul>
          )}
        </Card>

        <Card>
          <button
            onClick={() => setExcludedOpen(!excludedOpen)}
            className="flex w-full items-center justify-between"
          >
            <h3 className="font-semibold text-gray-900">What's not covered</h3>
            {excludedOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          {excludedOpen && (
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li>• Death by suicide within first 2 years</li>
              <li>• Material misrepresentation on application</li>
              <li>• Death while committing a felony</li>
              <li>• Active military service in combat zones</li>
            </ul>
          )}
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold text-gray-900">Documents</h3>
        <div className="mt-4 space-y-2">
          {['Policy Contract', 'Coverage Summary', 'Tax Documents'].map((doc) => (
            <button
              key={doc}
              onClick={() => addToast('info', `Downloading ${doc}...`)}
              className="flex w-full items-center justify-between rounded-lg border border-gray-100 p-3 text-sm transition hover:bg-gray-50"
            >
              <span className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-gray-400" />
                {doc}
              </span>
              <Download className="h-4 w-4 text-lifecor-orange" />
            </button>
          ))}
        </div>
      </Card>

      {policy.status === 'Active' && (
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => navigate('/add-coverage')}>
            <Plus className="h-4 w-4" />
            Increase my coverage
          </Button>
          <Button variant="outline" onClick={() => setCancelModal(true)}>
            <XCircle className="h-4 w-4" />
            Cancel my policy
          </Button>
        </div>
      )}

      {policy.status === 'Cancelled' && (
        <Card className="border-red-200 bg-red-50">
          <p className="text-sm font-medium text-red-700">
            This policy was cancelled. Contact Jessica if you'd like to explore options.
          </p>
        </Card>
      )}

      <Modal
        open={cancelModal}
        onClose={() => {
          setCancelModal(false)
          setCancelStep(0)
        }}
        size="md"
        footerAlign={cancelStep > 0 ? 'between' : 'end'}
        title={
          cancelStep === 0
            ? 'Before you cancel'
            : cancelStep === 1
              ? 'Why are you cancelling?'
              : 'Final confirmation'
        }
        footer={
          <>
            {cancelStep > 0 ? (
              <Button
                variant="outline"
                className="w-full sm:w-auto"
                onClick={() => setCancelStep(cancelStep - 1)}
              >
                Back
              </Button>
            ) : (
              <span className="hidden sm:block" />
            )}
            <Button
              variant={cancelStep === 2 ? 'danger' : 'primary'}
              loading={loading}
              className="w-full sm:min-w-[9rem] sm:w-auto"
              onClick={handleCancel}
            >
              {cancelStep === 0
                ? 'Continue'
                : cancelStep === 1
                  ? 'Next'
                  : 'Cancel my policy'}
            </Button>
          </>
        }
      >
        {cancelStep === 0 && (
          <div className="space-y-5">
            <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-4">
              <p className="text-sm leading-relaxed text-gray-700">
                Your rate is locked at age-35 pricing. A new policy later will cost significantly
                more.
              </p>
            </div>
            <p className="form-hint">
              Many policyholders find a quick conversation resolves billing or coverage questions
              without losing their locked rate.
            </p>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => {
                setCancelModal(false)
                navigate('/jessica')
              }}
            >
              <MessageCircle className="h-4 w-4" />
              Talk to Jessica first
            </Button>
          </div>
        )}
        {cancelStep === 1 && (
          <div className="space-y-3">
            <p className="form-hint mb-1">Select the reason that best describes your situation.</p>
            {CANCEL_REASONS.map((r) => (
              <label
                key={r}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 text-sm transition ${
                  cancelReason === r
                    ? 'border-lifecor-orange bg-orange-50/60'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="reason"
                  checked={cancelReason === r}
                  onChange={() => setCancelReason(r)}
                  className="accent-lifecor-orange"
                />
                <span className="font-medium text-gray-900">{r}</span>
              </label>
            ))}
          </div>
        )}
        {cancelStep === 2 && (
          <div className="space-y-4">
            <div className="rounded-lg border border-red-200 bg-red-50/70 p-4">
              <p className="text-sm leading-relaxed text-gray-700">
                This action <strong className="text-gray-900">cannot be undone</strong>. Your{' '}
                {formatCurrency(policy.faceAmount)} coverage will end and your locked rate of{' '}
                {formatCurrency(policy.monthlyPremium)}/month will be lost.
              </p>
            </div>
            <p className="rounded-lg border border-gray-100 bg-gray-50/80 p-4 text-sm text-gray-600">
              Your policy will be flagged in Cor Intelligence for retention outreach.
            </p>
          </div>
        )}
      </Modal>
    </div>
  )
}

function Stat({
  label,
  value,
  highlight,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className={`mt-0.5 font-medium ${highlight ? 'text-lifecor-orange' : 'text-gray-900'}`}>
        {value}
      </p>
    </div>
  )
}
