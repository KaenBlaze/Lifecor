import {
  ArrowRight,
  Calendar,
  ChevronRight,
  CreditCard,
  MessageCircle,
  Shield,
  Users,
  Zap,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { ConfirmModal } from '@/components/ui/Modal'
import { useApp } from '@/context/AppContext'
import { formatCurrency, formatDate, formatRelativeTime } from '@/data/mock'
import type { ActivityItem } from '@/types'

export function HomePage() {
  const { user, policy, beneficiaries, paymentMethod, activity, addPayment, addToast } = useApp()
  const navigate = useNavigate()
  const [payModal, setPayModal] = useState(false)
  const [payLoading, setPayLoading] = useState(false)
  const [activityModal, setActivityModal] = useState<ActivityItem | null>(null)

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
    <div className="space-y-5">
      <PageHeader
        title={`Welcome back, ${user.name.split(' ')[0]}`}
        description="Here's everything about your Lifecor coverage at a glance."
      />

      {/* Primary: Coverage hero */}
      <Card
        hover
        onClick={() => navigate('/coverage')}
        className="border-l-4 border-l-lifecor-navy p-6 shadow-md transition-shadow hover:shadow-lg md:p-8"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-3">
                <Shield className="h-6 w-6 text-lifecor-navy" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-lifecor-orange uppercase">
                  Your Coverage
                </p>
                <p className="metric-value-lg mt-0.5 text-gray-900">
                  {formatCurrency(policy.faceAmount)}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-600">{policy.product}</p>
            <p className="mt-1 flex items-center gap-1 text-sm font-medium text-lifecor-orange">
              Your rate is locked for life
              <ChevronRight className="h-4 w-4" />
            </p>
          </div>
          <Badge status={policy.status} />
        </div>

        <div className="mt-6 grid gap-4 rounded-xl bg-lifecor-cream/60 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-gray-500">Monthly premium</p>
            <p className="mt-0.5 text-lg font-semibold text-lifecor-orange">
              {formatCurrency(policy.monthlyPremium)}
              <span className="ml-1 text-xs font-normal text-gray-400">locked</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Policy number</p>
            <p className="mt-0.5 font-medium text-gray-900">{policy.policyNumber}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Term length</p>
            <p className="mt-0.5 font-medium text-gray-900">{policy.termLength} years</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Issued</p>
            <p className="mt-0.5 font-medium text-gray-900">{formatDate(policy.issueDate)}</p>
          </div>
        </div>
      </Card>

      {/* Secondary row */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card hover onClick={() => navigate('/payments')} className="p-4">
          <div className="flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-lifecor-orange" />
            <p className="text-xs font-medium tracking-wide text-gray-500 uppercase">Next Payment</p>
          </div>
          <p className="mt-2 font-serif text-xl font-bold text-gray-900">
            {formatCurrency(paymentMethod.nextPaymentAmount)}
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-600">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(paymentMethod.nextPaymentDate)}
          </div>
          <p className="mt-1 text-xs text-gray-500">
            {paymentMethod.brand} ••{paymentMethod.last4} · Autopay{' '}
            {paymentMethod.autopay ? 'on' : 'off'}
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setPayModal(true)
            }}
            className="mt-3 rounded-lg bg-lifecor-navy px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-lifecor-navy-light"
          >
            Pay now
          </button>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-gray-400" />
              <h3 className="text-xs font-medium tracking-wide text-gray-500 uppercase">
                Beneficiaries
              </h3>
            </div>
            <button
              onClick={() => navigate('/beneficiaries')}
              className="text-xs font-semibold text-lifecor-orange hover:underline"
            >
              Edit
            </button>
          </div>
          <div className="mt-3 space-y-1.5">
            {beneficiaries.map((b) => (
              <div key={b.id} className="flex items-center justify-between text-sm">
                <span className="truncate text-gray-700">
                  {b.name}{' '}
                  <span className="text-gray-400">({b.relationship})</span>
                </span>
                <span className="ml-2 shrink-0 font-medium">{b.allocation}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card
          hover
          onClick={() => navigate('/jessica')}
          className="flex items-center gap-3 border border-orange-100 bg-orange-50/20 p-4"
        >
          <div className="rounded-full bg-lifecor-orange p-2.5">
            <MessageCircle className="h-5 w-5 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-gray-900">Talk to Jessica</h3>
            <p className="text-xs text-gray-500">24/7 help with your policy</p>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-lifecor-orange" />
        </Card>
      </div>

      {/* Activity feed */}
      <Card className="p-5">
        <h3 className="text-sm font-semibold text-gray-900">Recent Activity</h3>
        <div className="mt-4 divide-y divide-gray-50">
          {activity.slice(0, 5).map((item) => (
            <button
              key={item.id}
              onClick={() => setActivityModal(item)}
              className="-mx-2 flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left transition hover:bg-gray-50"
            >
              <div className="rounded-full bg-gray-100 p-2">
                <Zap className="h-3.5 w-3.5 text-gray-500" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900">{item.title}</p>
                <p className="truncate text-xs text-gray-500">{item.description}</p>
              </div>
              <span className="shrink-0 text-xs text-gray-400">
                {formatRelativeTime(item.timestamp)}
              </span>
            </button>
          ))}
        </div>
      </Card>

      <ConfirmModal
        open={payModal}
        onClose={() => setPayModal(false)}
        onConfirm={handlePayNow}
        title="Confirm payment"
        message={`Pay ${formatCurrency(paymentMethod.nextPaymentAmount)} now using ${paymentMethod.brand} ending in ${paymentMethod.last4}?`}
        confirmLabel="Pay now"
        loading={payLoading}
      />

      <ConfirmModal
        open={!!activityModal}
        onClose={() => setActivityModal(null)}
        onConfirm={() => setActivityModal(null)}
        title={activityModal?.title ?? ''}
        message={`${activityModal?.description ?? ''}${activityModal?.confirmationId ? `\n\nConfirmation: ${activityModal.confirmationId}` : ''}`}
        confirmLabel="Close"
      />
    </div>
  )
}
