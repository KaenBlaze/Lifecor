import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  Flag,
  FolderClosed,
  LifeBuoy,
  Lock,
  ShieldCheck,
  Sparkle,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { ConfirmModal } from '@/components/ui/Modal'
import { useApp } from '@/context/AppContext'
import { formatCurrency, formatDate, formatRelativeTime } from '@/data/mock'
import { cn } from '@/lib/utils'

const cardClass =
  'rounded-[25px] border border-[rgba(145,158,171,0.12)] bg-white'
const cardClassSm =
  'rounded-[20px] border border-[rgba(145,158,171,0.12)] bg-white'

export function HomePage() {
  const { user, policy, beneficiaries, paymentMethod, documents, activity, addPayment, addToast } =
    useApp()
  const navigate = useNavigate()
  const [payModal, setPayModal] = useState(false)
  const [payLoading, setPayLoading] = useState(false)

  const handlePayNow = async () => {
    setPayLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    addPayment({
      id: `p-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      amount: paymentMethod.nextPaymentAmount,
      method: `${paymentMethod.brand} ••${paymentMethod.last4}`,
      status: 'paid',
    })
    setPayLoading(false)
    setPayModal(false)
    addToast('success', 'Payment processed successfully')
  }

  return (
    <div className="animate-fade-in space-y-8">
      {/* Header */}
      <header className="relative pb-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <p className="font-medium text-[#1E7240]">
            Welcome back, {user.name.split(' ')[0]}
          </p>
          <span className="hidden h-1 w-1 rounded-full bg-[#919EAB] sm:inline" aria-hidden />
          <p className="hidden text-[10px] text-[#163824] sm:inline">
            {formatDate(new Date().toISOString())}
          </p>
          <span className="hidden h-1 w-1 rounded-full bg-[#919EAB] sm:inline" aria-hidden />
          <p className="hidden text-[10px] text-[#6B7280] sm:inline">Last sync · just now</p>
        </div>
        <h1 className="mt-3 max-w-xl text-[32px] font-semibold leading-[39px] text-[#163824]">
          Good to see you, {user.name.split(' ')[0]}.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-5 text-[#6B7280]">
          Here's everything about your Lifecor coverage at a glance: policies, payments, and the
          people you're protecting.
        </p>
      </header>

      {/* Coverage hero */}
      <section className="relative overflow-hidden rounded-[25px] bg-[#163824] p-5 text-white sm:p-8">
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-stretch lg:justify-between">
          <div className="max-w-xl flex-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.09] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.02em] text-white">
              <Sparkle className="h-3.5 w-3.5 text-[#FF2200]" strokeWidth={1.75} />
              Your coverage
            </span>
            <p className="mt-4 text-[48px] font-semibold leading-[58px] text-white">
              {formatCurrency(policy.faceAmount)}
            </p>
            <p className="mt-3 max-w-lg text-sm leading-5 text-white/70">
              {policy.product} · {policy.termLength}-year term. Your rate is locked for life. No
              medical exam, no surprises.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                onClick={() => navigate('/policy')}
                className="flex h-[41px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#FF2200] px-3 text-sm font-semibold text-white transition hover:bg-[#e01e00] sm:w-auto"
              >
                View policy <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                onClick={() => navigate('/add-coverage')}
                className="flex h-[41px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/20 px-3 text-sm font-semibold text-white transition hover:bg-white/5 sm:w-auto"
              >
                Add rider
              </button>
              <span className="flex items-center gap-1.5 text-[11px] text-white/70">
                <span className="h-[5px] w-[5px] rounded-full bg-[#00D492]" />
                Active since {formatDate(policy.issueDate)}
              </span>
            </div>
          </div>

          <dl className="grid w-full grid-cols-2 gap-x-6 gap-y-5 border-white/20 p-4 sm:p-5 lg:w-[322px] lg:border-l lg:pl-8">
            <HeroStat
              label="Monthly premium"
              value={formatCurrency(policy.monthlyPremium)}
              accent
              icon={<Lock className="h-3 w-3" strokeWidth={1.5} />}
            />
            <HeroStat label="Policy number" value={policy.policyNumber} />
            <HeroStat label="Term length" value={`${policy.termLength} years`} />
            <HeroStat label="Issued" value={formatDate(policy.issueDate)} />
          </dl>
        </div>
      </section>

      {/* Next payment / Beneficiaries / Jessica */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className={cn(cardClass, 'p-5')}>
          <p className="flex items-center gap-2 text-base font-semibold text-[#163824]">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC]">
              <CreditCard className="h-5 w-5 text-[#163824]" strokeWidth={1.75} />
            </span>
            Next payment
          </p>
          <p className="mt-3 text-2xl font-bold leading-7 text-[#163824]">
            {formatCurrency(paymentMethod.nextPaymentAmount)}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-base text-[#6B7280]">
            <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
            {formatDate(paymentMethod.nextPaymentDate)} · {paymentMethod.brand} ••
            {paymentMethod.last4}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 rounded-full bg-[#DEEFE2] px-2.5 py-1.5 text-[11px] font-medium tracking-[0.02em] text-[#163824]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#163824]" />
              Autopay {paymentMethod.autopay ? 'on' : 'off'}
            </span>
            <button
              onClick={() => setPayModal(true)}
              className="flex h-[31px] min-w-[4.5rem] items-center justify-center gap-1.5 rounded-full bg-[#163824] px-3 text-[11px] font-medium tracking-[0.02em] text-[#DEEFE2] transition hover:bg-[#1a4530]"
            >
              Pay now <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className={cn(cardClass, 'p-5')}>
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-base font-semibold text-[#163824]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC]">
                <Users className="h-5 w-5 text-[#163824]" strokeWidth={1.75} />
              </span>
              Beneficiaries
            </p>
            <button
              onClick={() => navigate('/beneficiaries')}
              className="text-[13px] font-semibold text-[#FF2200] hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="mt-4 space-y-2">
            {beneficiaries.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-[15px] bg-[#F8FAFC] px-3 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-[#FFE3DF] text-xs font-medium text-[#163824]">
                    {b.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                  <div>
                    <p className="text-[15px] font-medium leading-[18px] text-[#163824]">{b.name}</p>
                    <p className="text-[10px] text-[#6B7280]">{b.relationship}</p>
                  </div>
                </div>
                <span className="text-[15px] font-semibold text-[#163824]">{b.allocation}%</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate('/beneficiaries')}
            className="mt-3 flex h-[37px] w-full items-center justify-center gap-1 rounded-xl border border-black/10 text-[13px] font-medium text-[#6B7280] transition hover:border-[#163824]/40 hover:text-[#163824]"
          >
            <UserPlus className="h-3.5 w-3.5" /> + Add beneficiary
          </button>
        </div>

        <div className={cn(cardClass, 'p-5')}>
          <p className="flex items-center gap-2 text-base font-semibold text-[#163824]">
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#F8FAFC]">
              <LifeBuoy className="h-5 w-5 text-[#163824]" strokeWidth={1.75} />
            </span>
            Talk to Jessica
          </p>
          <p className="mt-3 text-sm leading-5 text-[#6B7280]">
            Your dedicated concierge. 24/7 help with claims, payments, or policy changes.
          </p>
          <div className="my-4 border-t border-[#E5E7EB]" />
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE3DF] text-sm font-semibold text-[#163824]">
              J
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold text-[#163824]">Jessica Alvarez</p>
              <p className="text-[10px] text-[#6B7280]">Avg reply · 42 sec</p>
            </div>
            <button
              onClick={() => navigate('/support')}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF2200] text-white transition hover:bg-[#e01e00]"
            >
              <ArrowUpRight className="h-4 w-4 rotate-[30deg]" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="mb-3 text-2xl font-semibold text-[#163824]">Quick actions</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <QuickAction icon={ShieldCheck} label="View Policy" onClick={() => navigate('/policy')} />
          <QuickAction icon={Wallet} label="Pay" onClick={() => setPayModal(true)} />
          <QuickAction
            icon={Users}
            label="Beneficiaries"
            onClick={() => navigate('/beneficiaries')}
          />
          <QuickAction
            icon={FolderClosed}
            label="Documents"
            onClick={() => navigate('/documents')}
          />
          <QuickAction icon={FileText} label="File a Claim" onClick={() => navigate('/claims')} />
          <QuickAction icon={LifeBuoy} label="Get Help" onClick={() => navigate('/support')} />
        </div>
      </div>

      {/* Documents + Claims */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className={cn(cardClass, 'min-w-0 p-5 sm:p-6')}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-semibold text-[#163824]">Documents</h3>
            <button
              onClick={() => navigate('/documents')}
              className="shrink-0 text-xs font-medium text-[#FF2200] hover:underline"
            >
              View all
            </button>
          </div>
          <div className="mt-4 divide-y divide-[#E5E7EB]">
            {documents.slice(0, 3).map((doc) => (
              <button
                key={doc.id}
                onClick={() => navigate('/documents')}
                className="-mx-1 flex w-full items-center gap-3 rounded-lg px-1 py-3 text-left transition hover:bg-[#F8FAFC]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F8FAFC]">
                  <FileText className="h-5 w-5 text-[#6B7280]" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-[#6B7280]">
                  {doc.name}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#6B7280]" />
              </button>
            ))}
          </div>
        </div>

        <Card
          hover
          onClick={() => navigate('/claims')}
          className={cn(
            cardClass,
            'flex min-w-0 cursor-pointer items-start gap-4 bg-[#F5FFF9] p-5 sm:items-center sm:p-6',
          )}
        >
          <div className="shrink-0 rounded-full bg-[#DDF2E7] p-3">
            <FileText className="h-5 w-5 text-[#53916D]" strokeWidth={1.75} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-[#163824]">File or track a claim</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
              We'll guide you through every step, with Jessica on standby.
            </p>
          </div>
          <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#6B7280] sm:mt-0" />
        </Card>
      </div>

      {/* Recent activity + milestones */}
      <div className="grid gap-4 lg:grid-cols-5">
        <div className={cn(cardClass, 'min-w-0 p-5 sm:p-6 lg:col-span-3')}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="min-w-0 text-xl font-semibold text-[#163824]">Recent activity</h3>
            <button
              onClick={() => navigate('/payments')}
              className="shrink-0 text-xs font-medium text-[#FF2200] hover:underline"
            >
              View all
            </button>
          </div>
          <ul className="mt-4">
            {activity.slice(0, 3).map((item, i) => (
              <li
                key={item.id}
                className={cn(
                  'flex items-start gap-3 py-4 sm:gap-4',
                  i < 2 && 'border-b border-[#E5E7EB]',
                )}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DDF2E7] text-[#53916D]">
                  {item.type === 'payment' ? (
                    <CreditCard className="h-4 w-4" strokeWidth={1.75} />
                  ) : item.type === 'beneficiary' ? (
                    <Users className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-[13px] font-medium leading-4 text-[#163824]">{item.title}</p>
                    <span className="shrink-0 pt-0.5 text-xs text-[#6B7280]">
                      {formatRelativeTime(item.timestamp)}
                    </span>
                  </div>
                  <p className="mt-1 break-words text-xs leading-[15px] text-[#6B7280]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={cn(cardClass, 'flex min-w-0 flex-col p-5 sm:p-6 lg:col-span-2')}>
          <h3 className="flex items-center gap-2 text-xl font-semibold text-[#163824]">
            <Flag className="h-4 w-4 text-[#FF2200]" strokeWidth={1.75} />
            Policy milestones
          </h3>
          <ol className="mt-5 space-y-0">
            <Milestone done label="Application submitted" />
            <Milestone done label="Underwriting cleared" />
            <Milestone done label="Policy issued" />
            <Milestone label="First anniversary" sub="Jan 15, 2026" last />
          </ol>
          <div className="mt-auto w-full rounded-2xl bg-[#163824] p-4 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.02em] text-[#FF2200]">
              Next up
            </p>
            <p className="mt-1.5 text-base font-semibold">Review your beneficiaries</p>
            <p className="mt-1 text-xs text-white/70">We recommend a check-in every 12 months.</p>
            <button
              onClick={() => navigate('/beneficiaries')}
              className="mt-2 flex items-center gap-1 text-xs font-medium text-[#FF2200] hover:underline"
            >
              Review now <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <p className="pt-4 text-xs text-[#6B7280]">
        Lifecor · Building America's next generation life insurance carrier.
      </p>

      <ConfirmModal
        open={payModal}
        onClose={() => setPayModal(false)}
        onConfirm={handlePayNow}
        title="Confirm payment"
        message={`Pay ${formatCurrency(paymentMethod.nextPaymentAmount)} now using ${paymentMethod.brand} ending in ${paymentMethod.last4}?`}
        confirmLabel="Pay now"
        loading={payLoading}
      />
    </div>
  )
}

function HeroStat({
  label,
  value,
  accent,
  icon,
}: {
  label: string
  value: string
  accent?: boolean
  icon?: React.ReactNode
}) {
  return (
    <div>
      <dt className="text-[10px] font-normal uppercase text-white/70">{label}</dt>
      <dd
        className={cn(
          'mt-1.5 flex items-center gap-1.5 text-xl font-semibold',
          accent ? 'text-white' : 'text-white',
        )}
      >
        {value}
        {icon}
      </dd>
    </div>
  )
}

function QuickAction({
  icon: Icon,
  label,
  onClick,
}: {
  icon: LucideIcon
  label: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        cardClassSm,
        'flex flex-col items-center gap-2 px-2 py-5 text-center transition hover:border-[#163824]/20',
      )}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8FAFC]">
        <Icon className="h-5 w-5 text-[#163824]" strokeWidth={1.75} />
      </span>
      <span className="text-[13px] font-medium leading-tight text-black">{label}</span>
    </button>
  )
}

function Milestone({
  done,
  label,
  sub,
  last,
}: {
  done?: boolean
  label: string
  sub?: string
  last?: boolean
}) {
  return (
    <li className={cn('flex gap-3', !last && 'pb-4')}>
      <div className="relative flex flex-col items-center">
        {done ? (
          <span className="flex h-6 w-6 items-center justify-center rounded-full border-[1.6px] border-[#FF2200] bg-[#FF2200]">
            <CheckCircle2 className="h-3.5 w-3.5 text-white" strokeWidth={1.75} />
          </span>
        ) : (
          <span className="flex h-6 w-6 items-center justify-center rounded-full border-[1.6px] border-[#E5E7EB] bg-white text-[10px] font-semibold text-[#6B7280]">
            4
          </span>
        )}
        {!last && <span className="absolute top-6 h-4 w-px bg-[#E5E7EB]" />}
      </div>
      <div className="pb-2 pt-0.5">
        <p className={cn('text-sm font-medium', done ? 'text-[#163824]' : 'text-[#6B7280]')}>
          {label}
        </p>
        {sub && <p className="text-xs text-[#6B7280]">{sub}</p>}
      </div>
    </li>
  )
}
