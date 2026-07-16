import { ArrowLeft, ArrowRight, CheckCircle, FileText, LifeBuoy, Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { useApp } from '@/context/AppContext'
import { formatDate } from '@/data/mock'

const CLAIM_TYPES = [
  { key: 'death', label: 'Death benefit claim', help: 'File a claim as a beneficiary.' },
  { key: 'accelerated', label: 'Accelerated benefit', help: 'Access benefits for a qualifying terminal illness.' },
  { key: 'waiver', label: 'Premium waiver', help: 'Request a waiver due to disability.' },
]

const cardClass =
  'rounded-[20px] border border-[rgba(145,158,171,0.12)] bg-[#FFFFFF] p-6 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'

const inputCls =
  'w-full rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2.5 text-base leading-5 text-[#163824] focus:border-[#FF2200] focus:outline-none focus:ring-2 focus:ring-[#FF2200]/20 md:text-sm'

const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[#FF2200] px-5 py-2.5 text-sm font-medium text-[#FCFCFC] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] transition hover:bg-[#e01e00] disabled:opacity-60'

const btnOutline =
  'inline-flex items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-5 py-2.5 text-sm font-medium text-[#163824] transition hover:border-[#FF2200]/40'

const btnGreen =
  'inline-flex items-center justify-center gap-2 rounded-full bg-[#163824] px-5 py-2.5 text-sm font-medium text-[#F5FFF9] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] transition hover:bg-[#1a4530]'

export function ClaimsPage() {
  const { claims, policy, fileClaim, addToast } = useApp()
  const navigate = useNavigate()
  const [mode, setMode] = useState<'list' | 'file'>('list')
  const [step, setStep] = useState(0)
  const [type, setType] = useState('')
  const [description, setDescription] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmation, setConfirmation] = useState<string | null>(null)

  const reset = () => {
    setMode('list')
    setStep(0)
    setType('')
    setDescription('')
    setConfirmation(null)
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200))
    const claim = fileClaim({
      policyNumber: policy.policyNumber,
      type: CLAIM_TYPES.find((t) => t.key === type)?.label ?? 'Claim',
      description,
    })
    setSubmitting(false)
    setConfirmation(claim.claimNumber)
    addToast('success', 'Your claim was submitted')
  }

  if (confirmation) {
    return (
      <div className="mx-auto max-w-lg animate-fade-in space-y-6 py-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(236,231,221,0.6)]">
          <CheckCircle className="h-9 w-9 text-[#163824]" />
        </div>
        <div>
          <h1 className="font-sans text-3xl font-semibold tracking-[-0.75px] text-[#163824]">Claim submitted</h1>
          <p className="mt-2 text-base leading-6 text-[#6B7280]">
            We've received your claim and a specialist will reach out within 1–2 business days.
          </p>
        </div>
        <div className={`${cardClass} text-left`}>
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">Claim number</span>
            <span className="font-medium text-[#163824]">{confirmation}</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-[#6B7280]">Status</span>
            <Badge status="Submitted" />
          </div>
        </div>
        <button type="button" className={`${btnPrimary} w-full`} onClick={reset}>
          Back to claims
        </button>
      </div>
    )
  }

  if (mode === 'file') {
    return (
      <div className="mx-auto max-w-xl animate-fade-in space-y-6 py-2">
        <div>
          <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">Claims</p>
          <h1 className="mt-2 font-sans text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#163824] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
            File a claim
          </h1>
          <p className="mt-2 text-base leading-6 text-[#6B7280]">A few simple steps. We'll guide you through it.</p>
        </div>

        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition ${i <= step ? 'bg-[#FF2200]' : 'bg-[#E5E7EB]'}`}
            />
          ))}
        </div>

        {step === 0 && (
          <div className={`${cardClass} space-y-3`}>
            <h2 className="font-sans text-lg font-semibold tracking-[-0.45px] text-[#163824]">
              What kind of claim is this?
            </h2>
            {CLAIM_TYPES.map((t) => (
              <label
                key={t.key}
                className={`flex cursor-pointer items-start gap-3 rounded-[20px] border p-4 transition ${
                  type === t.key
                    ? 'border-[#FF2200] bg-[rgba(244,102,34,0.05)]'
                    : 'border-[#E5E7EB] bg-[#F8FAFC] hover:border-[#FF2200]/40'
                }`}
              >
                <input
                  type="radio"
                  name="ctype"
                  checked={type === t.key}
                  onChange={() => setType(t.key)}
                  className="mt-1 accent-[#FF2200]"
                />
                <div>
                  <p className="text-sm font-medium text-[#163824]">{t.label}</p>
                  <p className="text-xs text-[#6B7280]">{t.help}</p>
                </div>
              </label>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className={`${cardClass} space-y-4`}>
            <h2 className="font-sans text-lg font-semibold tracking-[-0.45px] text-[#163824]">
              Tell us what happened
            </h2>
            <div>
              <label className="mb-1.5 block text-[11.2px] font-semibold tracking-[1.344px] text-[#6B7280] uppercase">
                Policy
              </label>
              <input value={policy.policyNumber} readOnly className={`${inputCls} opacity-80`} />
            </div>
            <div>
              <label className="mb-1.5 block text-[11.2px] font-semibold tracking-[1.344px] text-[#6B7280] uppercase">
                Description
              </label>
              <textarea
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Share any details that will help us process your claim."
                className={`${inputCls} resize-none`}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={`${cardClass} space-y-4`}>
            <h2 className="font-sans text-lg font-semibold tracking-[-0.45px] text-[#163824]">Review & submit</h2>
            <dl className="space-y-0 text-sm">
              <div className="flex justify-between border-b border-[rgba(145,158,171,0.12)] py-3">
                <dt className="text-[#6B7280]">Claim type</dt>
                <dd className="font-medium text-[#163824]">{CLAIM_TYPES.find((t) => t.key === type)?.label}</dd>
              </div>
              <div className="flex justify-between border-b border-[rgba(145,158,171,0.12)] py-3">
                <dt className="text-[#6B7280]">Policy</dt>
                <dd className="font-medium text-[#163824]">{policy.policyNumber}</dd>
              </div>
              <div className="py-3">
                <dt className="text-[#6B7280]">Description</dt>
                <dd className="mt-1 text-[rgba(10,20,14,0.85)]">{description || '-'}</dd>
              </div>
            </dl>
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button type="button" className={`${btnGreen} w-full sm:w-auto`} onClick={() => (step > 0 ? setStep(step - 1) : reset())}>
            <ArrowLeft className="h-4 w-4" />
            {step === 0 ? 'Cancel' : 'Back'}
          </button>
          {step < 2 ? (
            <button
              type="button"
              className={`${btnPrimary} w-full sm:w-auto`}
              onClick={() => {
                if (step === 0 && !type) return addToast('error', 'Please choose a claim type')
                setStep(step + 1)
              }}
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button type="button" className={`${btnPrimary} w-full sm:w-auto`} disabled={submitting} onClick={handleSubmit}>
              {submitting && (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              )}
              Submit claim
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in mx-auto max-w-[1152px] space-y-8 py-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">Claims</p>
          <h1 className="mt-2 font-sans text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#163824] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
            Claims
          </h1>
          <p className="mt-2 text-base leading-6 text-[#6B7280]">File a new claim or track an existing one.</p>
        </div>
        <button type="button" className={btnPrimary} onClick={() => setMode('file')}>
          <Plus className="h-4 w-4" />
          File a claim
        </button>
      </div>

      {claims.length === 0 ? (
        <div className={`${cardClass} flex flex-col items-center gap-3 py-12 text-center`}>
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(236,231,221,0.6)]">
            <FileText className="h-7 w-7 text-[#163824]" strokeWidth={1.67} />
          </div>
          <div>
            <h3 className="font-sans text-lg font-semibold tracking-[-0.45px] text-[#163824]">No claims yet</h3>
            <p className="mx-auto mt-1 max-w-sm text-sm leading-5 text-[#6B7280]">
              We hope you never need to, but if you do, filing a claim takes just a few minutes and Jessica is here to
              help.
            </p>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <button type="button" className={btnPrimary} onClick={() => setMode('file')}>
              File a claim
            </button>
            <button type="button" className={btnOutline} onClick={() => navigate('/support')}>
              <LifeBuoy className="h-4 w-4" />
              Get help
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {claims.map((claim) => (
            <div key={claim.id} className={`${cardClass} flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4`}>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#163824]">{claim.type}</p>
                <p className="text-xs text-[#6B7280]">
                  {claim.claimNumber} · {claim.policyNumber} · Filed {formatDate(claim.filedDate)}
                </p>
              </div>
              <Badge status={claim.status} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
