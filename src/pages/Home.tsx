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
  'rounded-[20px] border border-[#DCD7CD]/70 bg-[#FDFCF8] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'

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
      <header className="relative flex items-end justify-between gap-4">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">
            Welcome back
          </p>
          <h1 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.2px] text-[#0A140E] sm:text-[2rem] md:text-[48px] md:leading-[60px]">
            Good to see you, {user.name.split(' ')[0]}.
          </h1>
          <p className="mt-2 max-w-xl text-base leading-6 text-[#4D5950]">
            Here's everything about your Lifecor coverage at a glance: policies, payments, and the
            people you're protecting.
          </p>
        </div>
        <div className="hidden shrink-0 text-right sm:block">
          <p className="text-xs font-medium text-[#0A140E]">{formatDate(new Date().toISOString())}</p>
          <p className="text-xs text-[#4D5950]">Last sync · just now</p>
        </div>
      </header>

      {/* Coverage hero */}
      <section
        className="relative overflow-hidden rounded-3xl p-5 text-[#F9F5EA] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] sm:p-8 md:p-10"
        style={{ background: 'linear-gradient(135deg, #163824 0%, #002112 100%)' }}
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -right-8 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute right-8 -top-10 h-52 w-52 rounded-full border border-white/10" />
          <div
            className="absolute right-10 top-20 h-24 w-24 rounded-full"
            style={{ background: 'rgba(244, 102, 34, 0.2)', filter: 'blur(40px)' }}
          />
        </div>

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl flex-1">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[2.16px] text-[#FF2200] uppercase">
              <Sparkle className="h-3.5 w-3.5" strokeWidth={1.75} />
              Your coverage
            </p>
            <p className="mt-4 font-display text-[2.25rem] font-semibold leading-[0.95] tracking-[-1.5px] sm:text-[2.75rem] md:text-[60px] md:leading-[57px]">
              {formatCurrency(policy.faceAmount)}
            </p>
            <p className="mt-3 max-w-lg text-base leading-6 text-[#F9F5EA]/75">
              {policy.product} · {policy.termLength}-year term. Your rate is locked for life. No
              medical exam, no surprises.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                onClick={() => navigate('/policy')}
                className="flex h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[#FF2200] px-5 text-sm font-medium text-[#FCFCFC] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] transition hover:bg-[#e01e00] sm:h-10 sm:w-auto"
              >
                View policy <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                onClick={() => navigate('/add-coverage')}
                className="flex h-11 w-full items-center justify-center gap-1.5 rounded-full border border-white/25 px-5 text-sm font-medium text-[#F9F5EA] transition hover:bg-white/5 sm:h-[41.6px] sm:w-auto"
              >
                Add rider
              </button>
              <span className="flex items-center gap-1.5 self-start rounded-full bg-white/10 px-3 py-1 text-xs text-[#F9F5EA]/80">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00D492]" />
                Active since {formatDate(policy.issueDate)}
              </span>
            </div>
          </div>

          <dl className="grid w-full grid-cols-2 gap-x-4 gap-y-4 rounded-[20px] border border-white/10 bg-white/5 p-4 sm:gap-x-6 sm:gap-y-5 sm:p-5 lg:w-[442px]">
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
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[1.68px] text-[#4D5950] uppercase">
            <span className="flex h-6 w-6 items-center justify-center rounded-[10px] bg-[#ECE7DD]">
              <CreditCard className="h-4 w-4 text-[#4D5950]" strokeWidth={1.75} />
            </span>
            Next payment
          </p>
          <p className="mt-3 font-display text-[30px] font-semibold leading-9 tracking-[-0.75px] text-[#0A140E]">
            {formatCurrency(paymentMethod.nextPaymentAmount)}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-[#4D5950]">
            <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
            {formatDate(paymentMethod.nextPaymentDate)} · {paymentMethod.brand} ••
            {paymentMethod.last4}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 rounded-full bg-[rgba(204,221,204,0.6)] px-2.5 py-1 text-xs font-medium text-[#163824]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#163824]" />
              Autopay {paymentMethod.autopay ? 'on' : 'off'}
            </span>
            <button
              onClick={() => setPayModal(true)}
              className="flex h-10 min-w-[7rem] items-center justify-center gap-1.5 rounded-full bg-[#163824] px-4 text-sm font-medium text-[#F9F5EA] transition hover:bg-[#1a4530] md:h-7 md:min-w-0 md:px-3.5 md:text-xs"
            >
              Pay now <ArrowRight className="h-3 w-3" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className={cn(cardClass, 'p-5')}>
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-[1.68px] text-[#4D5950] uppercase">
              <span className="flex h-6 w-6 items-center justify-center rounded-[10px] bg-[#ECE7DD]">
                <Users className="h-4 w-4 text-[#4D5950]" strokeWidth={1.75} />
              </span>
              Beneficiaries
            </p>
            <button
              onClick={() => navigate('/beneficiaries')}
              className="text-xs font-medium text-[#FF2200] hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="mt-4 space-y-2">
            {beneficiaries.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between rounded-2xl bg-[rgba(236,231,221,0.6)] px-3 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#163824] text-xs font-semibold text-[#F9F5EA]">
                    {b.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                  <div>
                    <p className="text-sm font-medium leading-[18px] text-[#0A140E]">{b.name}</p>
                    <p className="text-xs text-[#4D5950]">{b.relationship}</p>
                  </div>
                </div>
                <span className="font-display text-lg font-semibold tracking-[-0.45px] text-[#0A140E]">
                  {b.allocation}%
                </span>
              </div>
            ))}
          </div>
          <button
            onClick={() => navigate('/beneficiaries')}
            className="mt-3 flex h-[33.6px] w-full items-center justify-center gap-1 rounded-xl border border-dashed border-[#DCD7CD] text-xs text-[#4D5950] transition hover:border-[#163824]/40 hover:text-[#163824]"
          >
            <UserPlus className="h-3.5 w-3.5" /> + Add beneficiary
          </button>
        </div>

        <div className="rounded-[20px] border border-[#DCD7CD]/70 bg-[#163824] p-5 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[1.68px] text-[#F9F5EA]/70 uppercase">
            <span className="flex h-6 w-6 items-center justify-center rounded-[10px] bg-white/10">
              <LifeBuoy className="h-4 w-4 text-[#FF2200]" strokeWidth={1.75} />
            </span>
            Talk to Jessica
          </p>
          <p className="mt-3 text-sm leading-5 text-[#F9F5EA]/80">
            Your dedicated concierge. 24/7 help with claims, payments, or policy changes.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF2200] font-display text-sm font-semibold text-[#F9F5EA]">
              J
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[#F9F5EA]">Jessica Alvarez</p>
              <p className="text-xs text-[#F9F5EA]/60">Avg reply · 42 sec</p>
            </div>
            <button
              onClick={() => navigate('/support')}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF2200] text-white transition hover:bg-[#e01e00]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="mb-3 font-display text-lg font-semibold tracking-[-0.45px] text-[#0A140E]">
          Quick actions
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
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
      <div className="grid gap-4 md:grid-cols-2">
        <div className={cn(cardClass, 'p-6')}>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold tracking-[-0.45px] text-[#0A140E]">
              Documents
            </h3>
            <button
              onClick={() => navigate('/documents')}
              className="text-xs font-medium text-[#FF2200] hover:underline"
            >
              View all
            </button>
          </div>
          <div className="mt-4 divide-y divide-[#DCD7CD]/70">
            {documents.slice(0, 3).map((doc) => (
              <button
                key={doc.id}
                onClick={() => navigate('/documents')}
                className="-mx-1 flex w-full items-center gap-3 rounded-lg px-1 py-3 text-left transition hover:bg-[#F9F3E6]/60"
              >
                <FileText className="h-4 w-4 shrink-0 text-[#4D5950]" strokeWidth={1.75} />
                <span className="min-w-0 flex-1 truncate text-sm text-[#0A140E]">{doc.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#DCD7CD]" />
              </button>
            ))}
          </div>
        </div>

        <Card
          hover
          onClick={() => navigate('/claims')}
          className={cn(cardClass, 'flex cursor-pointer items-center gap-4 p-6')}
        >
          <div className="rounded-[10px] bg-[#ECE7DD] p-3">
            <FileText className="h-5 w-5 text-[#163824]" strokeWidth={1.75} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-[#0A140E]">File or track a claim</h3>
            <p className="text-xs text-[#4D5950]">
              We'll guide you through every step, with Jessica on standby.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#DCD7CD]" />
        </Card>
      </div>

      {/* Recent activity + milestones */}
      <div className="grid gap-4 lg:grid-cols-5">
        <div className={cn(cardClass, 'p-6 lg:col-span-3')}>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold tracking-[-0.45px] text-[#0A140E]">
              Recent activity
            </h3>
            <button
              onClick={() => navigate('/payments')}
              className="text-xs font-medium text-[#FF2200] hover:underline"
            >
              View all
            </button>
          </div>
          <ul className="mt-4">
            {activity.slice(0, 3).map((item, i) => (
              <li
                key={item.id}
                className={cn(
                  'flex items-start gap-4 py-4',
                  i < 2 && 'border-b border-[#DCD7CD]/70',
                )}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[rgba(22,56,36,0.06)] text-[#163824]">
                  {item.type === 'payment' ? (
                    <CreditCard className="h-4 w-4" strokeWidth={1.75} />
                  ) : item.type === 'beneficiary' ? (
                    <Users className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-medium leading-5 text-[#0A140E]">{item.title}</p>
                  <p className="mt-1 truncate text-sm text-[#4D5950]">{item.description}</p>
                </div>
                <span className="shrink-0 text-xs text-[#4D5950]">
                  {formatRelativeTime(item.timestamp)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={cn(cardClass, 'flex flex-col p-6 lg:col-span-2')}>
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold tracking-[-0.45px] text-[#0A140E]">
            <Flag className="h-4 w-4 text-[#FF2200]" strokeWidth={1.75} />
            Policy milestones
          </h3>
          <ol className="mt-5 space-y-0">
            <Milestone done label="Application submitted" />
            <Milestone done label="Underwriting cleared" />
            <Milestone done label="Policy issued" />
            <Milestone label="First anniversary" sub="Jan 15, 2026" last />
          </ol>
          <div className="mt-auto rounded-2xl bg-[#163824] p-4 text-[#F9F5EA]">
            <p className="text-xs font-semibold tracking-[1.68px] text-[#FF2200] uppercase">
              Next up
            </p>
            <p className="mt-1.5 font-display text-base font-semibold">Review your beneficiaries</p>
            <p className="mt-1 text-xs text-[#F9F5EA]/70">
              We recommend a check-in every 12 months.
            </p>
            <button
              onClick={() => navigate('/beneficiaries')}
              className="mt-2 flex items-center gap-1 text-xs font-medium text-[#FF2200] hover:underline"
            >
              Review now <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <p className="pt-4 text-xs text-[#4D5950]">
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
      <dt className="text-[11.2px] font-medium tracking-[1.344px] text-[#F9F5EA]/55 uppercase">
        {label}
      </dt>
      <dd
        className={cn(
          'mt-1.5 flex items-center gap-1.5 font-display text-lg font-semibold tracking-[-0.45px]',
          accent ? 'text-[#FF2200]' : 'text-[#F9F5EA]',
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
        cardClass,
        'flex flex-col items-center gap-2 px-2 py-3.5 text-center transition hover:border-[#163824]/30',
      )}
    >
      <Icon className="h-5 w-5 text-[#163824]" strokeWidth={1.75} />
      <span className="text-[11px] font-medium leading-tight text-[#0A140E]">{label}</span>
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
          <span className="flex h-6 w-6 items-center justify-center rounded-full border-[1.6px] border-[#DCD7CD] bg-[#FDFCF8] text-[10px] font-semibold text-[#4D5950]">
            4
          </span>
        )}
        {!last && <span className="absolute top-6 h-4 w-px bg-[#DCD7CD]" />}
      </div>
      <div className="pb-2 pt-0.5">
        <p className={cn('text-sm font-medium', done ? 'text-[#0A140E]' : 'text-[#4D5950]')}>
          {label}
        </p>
        {sub && <p className="text-xs text-[#4D5950]">{sub}</p>}
      </div>
    </li>
  )
}
