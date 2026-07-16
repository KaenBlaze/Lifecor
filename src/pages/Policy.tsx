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
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { useApp } from '@/context/AppContext'
import { formatCurrency, formatDate } from '@/data/mock'
import { cn } from '@/lib/utils'

const CANCEL_REASONS = ['Too expensive', 'No longer need coverage', 'Found a better rate', 'Other']
const DOCUMENTS = ['Policy Contract', 'Coverage Summary', 'Tax Documents']

const cardClass =
  'rounded-[20px] border border-[#E8ECEF]/70 bg-[#FFFFFF] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'

export function PolicyPage() {
  const { policy, cancelPolicy, addToast } = useApp()
  const navigate = useNavigate()
  const [coveredOpen, setCoveredOpen] = useState(true)
  const [excludedOpen, setExcludedOpen] = useState(true)
  const [cancelStep, setCancelStep] = useState(0)
  const [cancelModal, setCancelModal] = useState(false)
  const [cancelReason, setCancelReason] = useState('')
  const [loading, setLoading] = useState(false)

  const termEndYear = new Date(policy.issueDate).getFullYear() + policy.termLength

  const handleCancel = async () => {
    if (cancelStep === 0) return setCancelStep(1)
    if (cancelStep === 1) {
      if (!cancelReason) return addToast('error', 'Please select a reason')
      return setCancelStep(2)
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
    <div className="animate-fade-in space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[1.92px] text-[#FF5A2A] uppercase">Policy</p>
          <h1 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#21412E] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
            My coverage
          </h1>
          <p className="mt-2 max-w-xl text-base leading-6 text-[#6F7782]">
            Everything covered under your Lifecor life insurance policy.
          </p>
        </div>
        <button
          onClick={() => addToast('info', 'Downloading policy contract...')}
          className="flex h-9 items-center gap-1.5 rounded-full bg-[#173F2C] px-4 text-sm font-medium text-[#FFFFFF] transition hover:bg-[#1F4A35]"
        >
          Download policy <Download className="h-4 w-4" strokeWidth={1.75} />
        </button>
      </div>

      {/* Policy hero */}
      <section
        className="relative overflow-hidden rounded-3xl p-5 text-[#FFFFFF] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] sm:p-8 md:p-10"
        style={{ background: 'linear-gradient(135deg, #173F2C 0%, #0F2A1C 100%)' }}
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -right-8 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div
            className="absolute right-10 top-20 h-24 w-24 rounded-full"
            style={{ background: 'rgba(244, 102, 34, 0.2)', filter: 'blur(40px)' }}
          />
        </div>

        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#FFFFFF]">Policy #{policy.policyNumber}</p>
              <h2 className="mt-1 font-display text-[1.75rem] font-semibold tracking-[-0.75px] md:text-[30px] md:leading-9">
                {policy.product}
              </h2>
            </div>
            <span className="flex items-center gap-1.5 rounded-full border border-[#FFFFFF] bg-[rgba(22,56,36,0.7)] px-3 py-1 text-xs font-medium text-[#FFFFFF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]" />
              {policy.status}
            </span>
          </div>

          <dl className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <HeroStat label="Face amount" value={formatCurrency(policy.faceAmount)} />
            <HeroStat
              label="Monthly premium"
              value={`${formatCurrency(policy.monthlyPremium)} locked`}
              accent
            />
            <HeroStat label="Term length" value={`${policy.termLength} years`} />
            <HeroStat label="Issued" value={formatDate(policy.issueDate)} />
          </dl>

          <div className="mt-6 flex items-start gap-2.5 rounded-2xl bg-white/[0.08] px-4 py-3">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A2A]" strokeWidth={1.75} />
            <p className="text-sm font-semibold text-[#FFFFFF]">
              Your rate is locked. Issued at age-35 pricing, never increases.
            </p>
          </div>
        </div>
      </section>

      {/* Covered / Not covered */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="What's covered" open={coveredOpen} onToggle={() => setCoveredOpen(!coveredOpen)}>
          <BulletList
            items={[
              `Level death benefit of ${formatCurrency(policy.faceAmount)}`,
              `Coverage through December ${termEndYear}`,
              `${policy.benefits}: full face amount from day one`,
              '30-day free look period from issue date',
            ]}
          />
        </Panel>
        <Panel
          title="What's not covered"
          open={excludedOpen}
          onToggle={() => setExcludedOpen(!excludedOpen)}
        >
          <BulletList
            items={[
              'Death by suicide within first 2 years',
              'Material misrepresentation on application',
              'Death while committing a felony',
              'Active military service in combat zones',
            ]}
          />
        </Panel>
      </div>

      {/* Documents */}
      <div className={cn(cardClass, 'p-6')}>
        <h3 className="font-display text-lg font-semibold tracking-[-0.45px] text-[#21412E]">
          Documents
        </h3>
        <div className="mt-4 space-y-2">
          {DOCUMENTS.map((doc) => (
            <button
              key={doc}
              onClick={() => addToast('info', `Downloading ${doc}...`)}
              className="flex w-full items-center justify-between rounded-2xl bg-[rgba(236,231,221,0.5)] px-4 py-3 text-left transition hover:bg-[rgba(236,231,221,0.8)]"
            >
              <span className="flex items-center gap-3 text-sm font-medium text-[#21412E]">
                <FileText className="h-4 w-4 text-[#6F7782]" strokeWidth={1.75} />
                {doc}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-[10px]">
                <Download className="h-4 w-4 text-[#FF5A2A]" strokeWidth={1.75} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      {policy.status === 'Active' ? (
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigate('/add-coverage')}
            className="flex h-10 items-center gap-2 rounded-full bg-[#FF5A2A] px-5 text-sm font-medium text-[#FCFCFC] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] transition hover:bg-[#E84E22]"
          >
            <Plus className="h-4 w-4" strokeWidth={1.75} />
            Increase my coverage
          </button>
          <button
            onClick={() => setCancelModal(true)}
            className="flex h-[41.6px] items-center gap-2 rounded-full border border-[#E8ECEF] bg-[#F7F8FA] px-5 text-sm font-medium text-[#21412E] transition hover:bg-[#F0F2F4]"
          >
            <XCircle className="h-4 w-4" strokeWidth={1.75} />
            Cancel my policy
          </button>
        </div>
      ) : (
        <div className="rounded-[20px] border border-red-200 bg-red-50 p-5">
          <p className="text-sm font-medium text-red-700">
            This policy was cancelled. Talk to Jessica if you'd like to explore your options.
          </p>
        </div>
      )}

      {/* Cancel modal (unchanged flow) */}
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
              {cancelStep === 0 ? 'Continue' : cancelStep === 1 ? 'Next' : 'Cancel my policy'}
            </Button>
          </>
        }
      >
        {cancelStep === 0 && (
          <div className="space-y-5">
            <div className="rounded-lg border border-amber-200 bg-amber-50/80 p-4">
              <p className="text-sm leading-relaxed text-[#6F7782]">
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
                navigate('/support')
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
                    ? 'border-lifecor-green bg-lifecor-green-soft/60'
                    : 'border-[#E8ECEF] hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="reason"
                  checked={cancelReason === r}
                  onChange={() => setCancelReason(r)}
                  className="accent-lifecor-green"
                />
                <span className="font-medium text-[#21412E]">{r}</span>
              </label>
            ))}
          </div>
        )}
        {cancelStep === 2 && (
          <div className="space-y-4">
            <div className="rounded-lg border border-red-200 bg-red-50/70 p-4">
              <p className="text-sm leading-relaxed text-[#6F7782]">
                This action <strong className="text-[#21412E]">cannot be undone</strong>. Your{' '}
                {formatCurrency(policy.faceAmount)} coverage will end and your locked rate of{' '}
                {formatCurrency(policy.monthlyPremium)}/month will be lost.
              </p>
            </div>
            <p className="rounded-lg border border-[#E8ECEF] bg-gray-50/80 p-4 text-sm text-[#6F7782]">
              A specialist will reach out about retention options before your coverage ends.
            </p>
          </div>
        )}
      </Modal>
    </div>
  )
}

function HeroStat({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div>
      <dt className="text-xs font-medium text-[#FFFFFF]">{label}</dt>
      <dd
        className={cn(
          'mt-1.5 text-lg font-semibold leading-7',
          accent ? 'text-[#FF5A2A]' : 'text-[#FFFFFF]',
        )}
      >
        {value}
      </dd>
    </div>
  )
}

function Panel({
  title,
  open,
  onToggle,
  children,
}: {
  title: string
  open: boolean
  onToggle: () => void
  children: React.ReactNode
}) {
  return (
    <div className={cn(cardClass, 'overflow-hidden')}>
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-6 py-5 text-left"
      >
        <h3 className="font-display text-base font-semibold tracking-[-0.4px] text-[#21412E]">
          {title}
        </h3>
        {open ? (
          <ChevronUp className="h-4 w-4 text-[#21412E]" strokeWidth={1.75} />
        ) : (
          <ChevronDown className="h-4 w-4 text-[#21412E]" strokeWidth={1.75} />
        )}
      </button>
      {open && <div className="px-6 pb-6">{children}</div>}
    </div>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((it) => (
        <li key={it} className="flex items-start gap-2 text-sm leading-5 text-[rgba(10,20,14,0.8)]">
          <span className="text-[#FF5A2A]">•</span>
          {it}
        </li>
      ))}
    </ul>
  )
}
