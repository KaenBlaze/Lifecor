import { Calendar, CreditCard, Download, Lock, RefreshCw, Shield } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ConfirmModal, Modal } from '@/components/ui/Modal'
import { Switch } from '@/components/ui/Toggle'
import { useApp } from '@/context/AppContext'
import { formatCurrency, formatDate } from '@/data/mock'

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
  const [payModal, setPayModal] = useState(false)
  const [autopayModal, setAutopayModal] = useState(false)
  const [updateModal, setUpdateModal] = useState(false)
  const [receiptModal, setReceiptModal] = useState<(typeof paymentHistory)[0] | null>(null)
  const [loading, setLoading] = useState(false)

  const handlePayEarly = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    addPayment({
      id: `p-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      amount: paymentMethod.nextPaymentAmount,
      method: `${paymentMethod.brand} ••${paymentMethod.last4}`,
      status: 'paid',
    })
    setLoading(false)
    setPayModal(false)
    addToast('success', 'Payment processed')
  }

  const handleAutopayOff = () => {
    toggleAutopay(false)
    setAutopayModal(false)
    addToast('info', 'Autopay has been turned off')
  }

  const handleUpdateCard = async () => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    updatePaymentMethod({ last4: '4242', brand: 'Visa' })
    setLoading(false)
    setUpdateModal(false)
    addToast('success', 'Payment method updated')
  }

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        title="Payments"
        description="Manage your billing and payment history."
      />

      <Card className="border-l-4 border-l-lifecor-navy p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-orange-50 p-2.5">
              <Shield className="h-5 w-5 text-lifecor-navy" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Billing for policy</p>
              <p className="font-medium text-gray-900">
                {policy.policyNumber} · {policy.product}
              </p>
            </div>
          </div>
          <div className="text-right text-sm">
            <p className="text-gray-500">Locked monthly premium</p>
            <p className="font-semibold text-lifecor-orange">
              {formatCurrency(policy.monthlyPremium)}
            </p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <p className="text-xs font-medium tracking-wide text-gray-500 uppercase">Next Payment</p>
          <p className="metric-value-lg mt-1">{formatCurrency(paymentMethod.nextPaymentAmount)}</p>
          <div className="mt-3 flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-4 w-4" />
            Due {formatDate(paymentMethod.nextPaymentDate)}
          </div>
          <p className="mt-2 text-sm text-gray-500">
            {paymentMethod.brand} ending in {paymentMethod.last4}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Autopay is {paymentMethod.autopay ? 'enabled' : 'disabled'} for this policy
          </p>
          <Button className="mt-5" variant="secondary" onClick={() => setPayModal(true)}>
            Pay early
          </Button>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CreditCard className="h-5 w-5 text-gray-400" />
              <div>
                <p className="font-medium text-gray-900">Payment method</p>
                <p className="text-sm text-gray-500">
                  {paymentMethod.brand} •••• {paymentMethod.last4}
                </p>
              </div>
            </div>
            <Button variant="outline" className="!text-xs" onClick={() => setUpdateModal(true)}>
              Update
            </Button>
          </div>
          <div className="mt-6 border-t border-gray-50 pt-4">
            <Switch
              checked={paymentMethod.autopay}
              onChange={(v) => {
                if (!v) setAutopayModal(true)
                else toggleAutopay(true)
              }}
              label={`Autopay ${paymentMethod.autopay ? 'on' : 'off'}`}
            />
          </div>
          <p className="mt-4 text-xs text-gray-500">
            Payments are applied to {policy.policyNumber}. Late payments may affect policy status.
          </p>
        </Card>
      </div>

      <Card className="p-6">
        <h3 className="text-sm font-semibold text-gray-900">Payment History</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs text-gray-500">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Method</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paymentHistory.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="py-3">{formatDate(p.date)}</td>
                  <td className="py-3 font-medium">{formatCurrency(p.amount)}</td>
                  <td className="py-3 text-gray-500">{p.method}</td>
                  <td className="py-3">
                    <Badge status={p.status} label={p.status} />
                  </td>
                  <td className="py-3">
                    <button
                      onClick={() => setReceiptModal(p)}
                      className="text-xs font-medium text-lifecor-orange hover:underline"
                    >
                      Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <button
        onClick={() => navigate('/jessica')}
        className="flex items-center gap-2 text-sm text-gray-500 hover:text-lifecor-orange"
      >
        <RefreshCw className="h-4 w-4" />
        Why did a payment fail? Ask Jessica
      </button>

      <ConfirmModal
        open={payModal}
        onClose={() => setPayModal(false)}
        onConfirm={handlePayEarly}
        title="Pay early"
        message={`Pay ${formatCurrency(paymentMethod.nextPaymentAmount)} now?`}
        confirmLabel="Pay now"
        loading={loading}
      />

      <ConfirmModal
        open={autopayModal}
        onClose={() => setAutopayModal(false)}
        onConfirm={handleAutopayOff}
        title="Turn off autopay?"
        message="Are you sure? Missed payments can lapse your policy."
        confirmLabel="Turn off autopay"
        danger
      />

      <Modal
        open={updateModal}
        onClose={() => setUpdateModal(false)}
        title="Update payment method"
        size="md"
        footer={
          <>
            <Button variant="outline" className="w-full sm:w-auto" onClick={() => setUpdateModal(false)}>
              Cancel
            </Button>
            <Button loading={loading} className="w-full sm:min-w-[8rem] sm:w-auto" onClick={handleUpdateCard}>
              Save payment method
            </Button>
          </>
        }
      >
        <div className="space-y-6">
          <div className="flex items-start gap-3 rounded-lg border border-gray-100 bg-gray-50/70 p-4">
            <div className="rounded-lg bg-white p-2 shadow-sm">
              <CreditCard className="h-5 w-5 text-lifecor-navy" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Current card on file</p>
              <p className="form-hint mt-0.5">
                {paymentMethod.brand} ending in {paymentMethod.last4}
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="form-label">Card number</label>
              <input
                placeholder="4242 4242 4242 4242"
                className="form-input"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="form-label">Expiry</label>
                <input placeholder="MM/YY" className="form-input" />
              </div>
              <div>
                <label className="form-label">CVC</label>
                <input placeholder="123" className="form-input" />
              </div>
            </div>
          </div>

          <p className="flex items-center gap-2 text-xs text-gray-500">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            Your card details are encrypted and never stored in plain text.
          </p>
        </div>
      </Modal>

      <Modal
        open={!!receiptModal}
        onClose={() => setReceiptModal(null)}
        title="Payment receipt"
        footer={<Button onClick={() => setReceiptModal(null)}>Close</Button>}
      >
        {receiptModal && (
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-gray-500">Amount:</span>{' '}
              <strong>{formatCurrency(receiptModal.amount)}</strong>
            </p>
            <p>
              <span className="text-gray-500">Date:</span> {formatDate(receiptModal.date)}
            </p>
            <p>
              <span className="text-gray-500">Method:</span> {receiptModal.method}
            </p>
            <p>
              <span className="text-gray-500">Status:</span> {receiptModal.status}
            </p>
            <button className="mt-4 flex items-center gap-2 text-lifecor-orange hover:underline">
              <Download className="h-4 w-4" />
              Download receipt
            </button>
          </div>
        )}
      </Modal>
    </div>
  )
}
