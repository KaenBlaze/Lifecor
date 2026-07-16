import { Calendar, Download, HelpCircle, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { ConfirmModal, Modal } from '@/components/ui/Modal'
import { Switch } from '@/components/ui/Toggle'
import { useApp } from '@/context/AppContext'
import { formatCurrency, formatDate } from '@/data/mock'
import { cn } from '@/lib/utils'
import type { PaymentRecord } from '@/types'

const cardClass =
  'rounded-[20px] border border-[#E8ECEF]/70 bg-[#FFFFFF] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'

export function PaymentsPage() {
  const {
    policy,
    paymentMethod,
    paymentHistory,
    toggleAutopay,
    updatePaymentMethod,
    addPayment,
    addToast,
  } = useApp()
  const navigate = useNavigate()

  const [payEarlyOpen, setPayEarlyOpen] = useState(false)
  const [paying, setPaying] = useState(false)
  const [autopayWarn, setAutopayWarn] = useState(false)
  const [updateOpen, setUpdateOpen] = useState(false)
  const [savingMethod, setSavingMethod] = useState(false)
  const [methodForm, setMethodForm] = useState({
    brand: paymentMethod.brand,
    last4: paymentMethod.last4,
  })
  const [receipt, setReceipt] = useState<PaymentRecord | null>(null)

  const premium = policy.monthlyPremium
  const isActive = policy.status === 'Active'

  const handlePayEarly = async () => {
    setPaying(true)
    await new Promise((r) => setTimeout(r, 1200))
    addPayment({
      id: `p-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      amount: premium,
      method: `${paymentMethod.brand} ••${paymentMethod.last4}`,
      status: 'paid',
    })
    setPaying(false)
    setPayEarlyOpen(false)
    addToast('success', 'Payment processed successfully')
  }

  const handleAutopayChange = (next: boolean) => {
    if (next) {
      toggleAutopay(true)
      addToast('success', 'Autopay enabled')
    } else {
      setAutopayWarn(true)
    }
  }

  const confirmDisableAutopay = () => {
    toggleAutopay(false)
    setAutopayWarn(false)
    addToast('info', "Autopay disabled. You'll need to pay manually each month")
  }

  const handleSaveMethod = async () => {
    setSavingMethod(true)
    await new Promise((r) => setTimeout(r, 1000))
    updatePaymentMethod({ brand: methodForm.brand, last4: methodForm.last4 })
    setSavingMethod(false)
    setUpdateOpen(false)
    addToast('success', 'Payment method updated')
  }

  return (
    <div className="animate-fade-in space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[1.92px] text-[#FF5A2A] uppercase">Payments</p>
          <h1 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#21412E] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
            Payments
          </h1>
          <p className="mt-2 max-w-xl text-base leading-6 text-[#6F7782]">
            Manage your billing, payment method, and autopay preferences.
          </p>
        </div>
      </div>

      {/* Next payment + Autopay */}
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className={cn(cardClass, 'p-6')}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[11.2px] font-semibold tracking-[1.568px] text-[#6F7782] uppercase">
                Next payment
              </p>
              <p className="mt-2 font-display text-[2.5rem] font-semibold leading-none tracking-[-1.2px] text-[#21412E] sm:text-5xl">
                {formatCurrency(premium)}
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-xs leading-4 text-[#6F7782]">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                {isActive
                  ? `Due ${formatDate(paymentMethod.nextPaymentDate)}`
                  : 'No payment due. Policy cancelled'}
              </p>
            </div>
            {isActive && (
              <button
                onClick={() => setPayEarlyOpen(true)}
                className="flex h-11 w-full shrink-0 items-center justify-center rounded-full bg-[#FF5A2A] px-5 text-sm font-semibold text-[#FCFCFC] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] transition hover:bg-[#E84E22] sm:h-10 sm:w-auto"
              >
                Pay early
              </button>
            )}
          </div>
          {isActive && paymentMethod.autopay && (
            <div className="mt-5 rounded-2xl border border-[#E8ECEF] bg-[rgba(236,231,221,0.4)] px-4 py-3 text-sm leading-5 text-[rgba(10,20,14,0.75)]">
              Autopay is on. {formatCurrency(premium)} will be charged automatically to your{' '}
              {paymentMethod.brand} ending in {paymentMethod.last4} on{' '}
              {formatDate(paymentMethod.nextPaymentDate)}.
            </div>
          )}
        </div>

        <div className={cn(cardClass, 'p-6')}>
          <h2 className="font-display text-base font-semibold tracking-[-0.4px] text-[#21412E]">
            Autopay
          </h2>
          <p className="mt-1.5 text-sm leading-5 text-[#6F7782]">
            Automatically pay your premium each month so coverage never lapses.
          </p>
          <div className="mt-5 flex items-center justify-between rounded-2xl bg-[rgba(236,231,221,0.4)] px-4 py-3">
            <span className="text-sm font-medium text-[#21412E]">
              {paymentMethod.autopay ? 'Enabled' : 'Disabled'}
            </span>
            <Switch checked={paymentMethod.autopay} onChange={handleAutopayChange} />
          </div>
        </div>
      </div>

      {/* Payment method (dark) */}
      <div
        className={cn(
          cardClass,
          'border-[#E8ECEF]/70 bg-[#173F2C] p-5 text-[#FFFFFF]',
        )}
      >
        <p className="text-xs font-semibold tracking-[1.68px] text-[rgba(249,245,234,0.6)] uppercase">
          Payment method
        </p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="flex h-10 w-14 items-center justify-center rounded-[10px] bg-white/10 font-display text-xs font-semibold text-[#FFFFFF]">
            VISA
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-base font-medium leading-6 text-[#FFFFFF]">
              •••• {paymentMethod.last4}
            </p>
            <p className="text-xs leading-4 text-[rgba(249,245,234,0.6)]">Expires 08/28</p>
          </div>
          <button
            onClick={() => setUpdateOpen(true)}
            className="flex h-10 items-center justify-center rounded-full bg-[#FF5A2A] px-4 text-sm font-medium text-[#FCFCFC] transition hover:bg-[#E84E22] md:h-7 md:px-3 md:text-xs"
          >
            Update
          </button>
        </div>
      </div>

      {/* Payment history */}
      <div className={cn(cardClass, 'overflow-hidden')}>
        <div className="px-4 pt-5 pb-2 sm:px-6 sm:pt-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.4px] text-[#21412E]">
            Payment history
          </h2>
        </div>

        {/* Mobile cards */}
        <div className="divide-y divide-[#E8ECEF]/70 md:hidden">
          {paymentHistory.map((record) => (
            <button
              key={record.id}
              type="button"
              onClick={() => setReceipt(record)}
              className="flex w-full flex-col gap-2 px-4 py-4 text-left transition hover:bg-[rgba(236,231,221,0.35)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-[#21412E]">{formatCurrency(record.amount)}</p>
                  <p className="mt-0.5 text-sm text-[rgba(10,20,14,0.75)]">{formatDate(record.date)}</p>
                  <p className="mt-0.5 text-xs text-[#6F7782]">{record.method}</p>
                </div>
                <span
                  className={cn(
                    'inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
                    record.status === 'paid'
                      ? 'border-[#CCDDCC] text-[#173F2C]'
                      : record.status === 'failed'
                        ? 'border-red-200 bg-red-50 text-red-600'
                        : 'border-[#E8ECEF] text-[#6F7782]',
                  )}
                >
                  {record.status === 'paid'
                    ? 'Paid'
                    : record.status === 'failed'
                      ? 'Failed'
                      : 'Refunded'}
                </span>
              </div>
              {record.status === 'failed' ? (
                <div className="flex flex-wrap gap-3 pt-1">
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation()
                      addPayment({
                        ...record,
                        id: `p-${Date.now()}`,
                        date: new Date().toISOString().split('T')[0],
                        status: 'paid',
                      })
                      addToast('success', 'Payment retried successfully')
                    }}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#FF5A2A]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Retry
                  </span>
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate('/support')
                    }}
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#6F7782]"
                  >
                    <HelpCircle className="h-3.5 w-3.5" /> Why failed?
                  </span>
                </div>
              ) : (
                <span className="text-xs font-medium text-[#6F7782]">View receipt</span>
              )}
            </button>
          ))}
        </div>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs font-normal tracking-[1.2px] text-[#6F7782] uppercase">
                <th className="px-6 py-3 font-normal">Date</th>
                <th className="px-6 py-3 font-normal">Amount</th>
                <th className="px-6 py-3 font-normal">Method</th>
                <th className="px-6 py-3 font-normal">Status</th>
                <th className="px-6 py-3 text-right font-normal">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((record) => (
                <tr
                  key={record.id}
                  onClick={() => setReceipt(record)}
                  className="cursor-pointer border-t border-[#E8ECEF]/70 transition hover:bg-[rgba(236,231,221,0.35)]"
                >
                  <td className="px-6 py-[17px] text-[rgba(10,20,14,0.85)]">
                    {formatDate(record.date)}
                  </td>
                  <td className="px-6 py-[17px] font-semibold text-[#21412E]">
                    {formatCurrency(record.amount)}
                  </td>
                  <td className="px-6 py-[17px] text-[rgba(10,20,14,0.75)]">{record.method}</td>
                  <td className="px-6 py-[17px]">
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
                        record.status === 'paid'
                          ? 'border-[#CCDDCC] text-[#173F2C]'
                          : record.status === 'failed'
                            ? 'border-red-200 bg-red-50 text-red-600'
                            : 'border-[#E8ECEF] text-[#6F7782]',
                      )}
                    >
                      {record.status === 'paid'
                        ? 'Paid'
                        : record.status === 'failed'
                          ? 'Failed'
                          : 'Refunded'}
                    </span>
                  </td>
                  <td className="px-6 py-[17px] text-right">
                    {record.status === 'failed' ? (
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            addPayment({
                              ...record,
                              id: `p-${Date.now()}`,
                              date: new Date().toISOString().split('T')[0],
                              status: 'paid',
                            })
                            addToast('success', 'Payment retried successfully')
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#FF5A2A] hover:underline"
                        >
                          <RefreshCw className="h-3 w-3" /> Retry
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            navigate('/support')
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#6F7782] hover:text-[#FF5A2A]"
                        >
                          <HelpCircle className="h-3 w-3" /> Why did this fail?
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs font-medium text-[#6F7782]">Receipt</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pay early confirmation */}
      <ConfirmModal
        open={payEarlyOpen}
        onClose={() => setPayEarlyOpen(false)}
        onConfirm={handlePayEarly}
        loading={paying}
        title="Pay early"
        message={`Charge ${formatCurrency(premium)} now to your ${paymentMethod.brand} ending in ${paymentMethod.last4}? This covers your next monthly premium.`}
        confirmLabel="Pay now"
      />

      {/* Disable autopay warning */}
      <ConfirmModal
        open={autopayWarn}
        onClose={() => setAutopayWarn(false)}
        onConfirm={confirmDisableAutopay}
        danger
        title="Turn off autopay?"
        message="If autopay is off, you'll need to pay your premium manually each month. A missed payment could cause your coverage to lapse. Are you sure?"
        confirmLabel="Turn off autopay"
      />

      {/* Update method form */}
      <Modal
        open={updateOpen}
        onClose={() => setUpdateOpen(false)}
        title="Update payment method"
        footer={
          <>
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setUpdateOpen(false)}>
              Cancel
            </Button>
            <Button loading={savingMethod} className="w-full sm:w-auto" onClick={handleSaveMethod}>
              Save method
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="form-label">Card brand</label>
            <select
              value={methodForm.brand}
              onChange={(e) => setMethodForm({ ...methodForm, brand: e.target.value })}
              className="form-input"
            >
              <option>Visa</option>
              <option>Mastercard</option>
              <option>American Express</option>
              <option>Discover</option>
            </select>
          </div>
          <div>
            <label className="form-label">Card number</label>
            <input
              inputMode="numeric"
              maxLength={4}
              value={`•••• •••• •••• ${methodForm.last4}`}
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, '').slice(-4)
                if (digits) setMethodForm({ ...methodForm, last4: digits })
              }}
              className="form-input"
            />
            <p className="form-hint">Mocked for demo. Enter the last 4 digits.</p>
          </div>
        </div>
      </Modal>

      {/* Receipt modal */}
      <Modal
        open={!!receipt}
        onClose={() => setReceipt(null)}
        title="Payment receipt"
        footer={
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => {
              addToast('info', 'Downloading receipt...')
              setReceipt(null)
            }}
          >
            <Download className="h-4 w-4" /> Download receipt
          </Button>
        }
      >
        {receipt && (
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-gray-50 pb-3">
              <dt className="text-[#6F7782]">Date</dt>
              <dd className="font-medium text-[#21412E]">{formatDate(receipt.date)}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-3">
              <dt className="text-[#6F7782]">Amount</dt>
              <dd className="font-serif text-lg font-bold text-lifecor-orange">
                {formatCurrency(receipt.amount)}
              </dd>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-3">
              <dt className="text-[#6F7782]">Method</dt>
              <dd className="font-medium text-[#21412E]">{receipt.method}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-3">
              <dt className="text-[#6F7782]">Policy</dt>
              <dd className="font-medium text-[#21412E]">{policy.policyNumber}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#6F7782]">Status</dt>
              <dd className="font-medium capitalize text-[#21412E]">{receipt.status}</dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  )
}
