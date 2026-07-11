import { Calendar, CreditCard, Download, HelpCircle, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ConfirmModal, Modal } from '@/components/ui/Modal'
import { PageHeader } from '@/components/ui/PageHeader'
import { Switch } from '@/components/ui/Toggle'
import { useApp } from '@/context/AppContext'
import { formatCurrency, formatDate } from '@/data/mock'
import type { PaymentRecord } from '@/types'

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
    addToast('info', "Autopay disabled — you'll need to pay manually each month")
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
    <div className="animate-fade-in space-y-6">
      <PageHeader
        title="Payments"
        description="Manage your billing, payment method, and autopay preferences."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Next payment */}
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="metric-label">Next payment</p>
              <p className="metric-value-lg mt-1">{formatCurrency(premium)}</p>
              <p className="form-hint mt-1 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {isActive
                  ? `Due ${formatDate(paymentMethod.nextPaymentDate)}`
                  : 'No payment due — policy cancelled'}
              </p>
            </div>
            {isActive && (
              <Button onClick={() => setPayEarlyOpen(true)}>Pay early</Button>
            )}
          </div>
          {isActive && paymentMethod.autopay && (
            <div className="mt-5 rounded-lg bg-lifecor-cream/50 px-4 py-3 text-sm text-gray-600">
              Autopay is on. {formatCurrency(premium)} will be charged automatically to your{' '}
              {paymentMethod.brand} ending in {paymentMethod.last4} on{' '}
              {formatDate(paymentMethod.nextPaymentDate)}.
            </div>
          )}
        </Card>

        {/* Autopay */}
        <Card>
          <h2 className="form-section-title">Autopay</h2>
          <p className="form-section-lead mt-1">
            Automatically pay your premium each month so coverage never lapses.
          </p>
          <div className="mt-4 flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50/50 px-4 py-3">
            <span className="text-sm font-medium text-gray-700">
              {paymentMethod.autopay ? 'Enabled' : 'Disabled'}
            </span>
            <Switch checked={paymentMethod.autopay} onChange={handleAutopayChange} />
          </div>
        </Card>
      </div>

      {/* Payment method */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="form-section-title">Payment method on file</h2>
          <Button variant="outline" onClick={() => setUpdateOpen(true)}>
            Update
          </Button>
        </div>
        <div className="mt-4 flex items-center gap-4 rounded-lg border border-gray-100 bg-gray-50/50 p-4">
          <div className="rounded-lg bg-white p-2.5 shadow-sm">
            <CreditCard className="h-5 w-5 text-lifecor-navy" />
          </div>
          <div>
            <p className="font-medium text-gray-900">
              {paymentMethod.brand} ending in {paymentMethod.last4}
            </p>
            <p className="text-sm text-gray-500">Expires 08/28 · {policy.paymentMode} billing</p>
          </div>
        </div>
      </Card>

      {/* Payment history */}
      <Card className="overflow-hidden p-0">
        <div className="border-b border-gray-100 px-5 py-4">
          <h2 className="form-section-title">Payment history</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs text-gray-400">
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Method</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((record) => (
                <tr
                  key={record.id}
                  onClick={() => setReceipt(record)}
                  className="cursor-pointer border-b border-gray-50 transition last:border-0 hover:bg-gray-50/60"
                >
                  <td className="px-5 py-3.5 text-gray-700">{formatDate(record.date)}</td>
                  <td className="px-5 py-3.5 font-medium text-gray-900">
                    {formatCurrency(record.amount)}
                  </td>
                  <td className="px-5 py-3.5 text-gray-500">{record.method}</td>
                  <td className="px-5 py-3.5">
                    <Badge status={record.status} label={record.status === 'paid' ? 'Paid' : record.status === 'failed' ? 'Failed' : 'Refunded'} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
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
                          className="inline-flex items-center gap-1 text-xs font-medium text-lifecor-orange hover:underline"
                        >
                          <RefreshCw className="h-3 w-3" /> Retry
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            navigate('/jessica')
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-lifecor-orange"
                        >
                          <HelpCircle className="h-3 w-3" /> Why did this fail?
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">Receipt</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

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
            <Button
              loading={savingMethod}
              className="w-full sm:w-auto"
              onClick={handleSaveMethod}
            >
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
            <p className="form-hint">Mocked for demo — enter the last 4 digits.</p>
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
              <dt className="text-gray-500">Date</dt>
              <dd className="font-medium text-gray-900">{formatDate(receipt.date)}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-3">
              <dt className="text-gray-500">Amount</dt>
              <dd className="font-serif text-lg font-bold text-lifecor-orange">
                {formatCurrency(receipt.amount)}
              </dd>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-3">
              <dt className="text-gray-500">Method</dt>
              <dd className="font-medium text-gray-900">{receipt.method}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-3">
              <dt className="text-gray-500">Policy</dt>
              <dd className="font-medium text-gray-900">{policy.policyNumber}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Status</dt>
              <dd>
                <Badge status={receipt.status} label={receipt.status === 'paid' ? 'Paid' : receipt.status} />
              </dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  )
}
