import { ArrowRight, Shield } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useApp } from '@/context/AppContext'
import { calculatePremium, formatCurrency } from '@/data/mock'

export function QuotePage() {
  const { user } = useApp()
  const navigate = useNavigate()
  const premium = calculatePremium(500000, user.age, user.tobacco)

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        title="Quote"
        description="See what coverage could cost based on your profile. Rates lock at issue."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="font-serif text-lg font-semibold text-gray-900">Your estimated quote</h2>
          <p className="mt-1 text-sm text-gray-500">
            Based on {user.name}, age {user.age}, {user.state},{' '}
            {user.tobacco ? 'tobacco' : 'non-tobacco'}.
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between border-b border-gray-50 py-2">
              <dt className="text-gray-500">Product</dt>
              <dd className="font-medium">Simplified Issue Life</dd>
            </div>
            <div className="flex justify-between border-b border-gray-50 py-2">
              <dt className="text-gray-500">Coverage</dt>
              <dd className="font-medium">{formatCurrency(500000)}</dd>
            </div>
            <div className="flex justify-between border-b border-gray-50 py-2">
              <dt className="text-gray-500">Term</dt>
              <dd className="font-medium">20 years</dd>
            </div>
            <div className="flex justify-between py-2">
              <dt className="text-gray-500">Monthly premium</dt>
              <dd className="metric-value metric-value-accent">{formatCurrency(premium)} (locked)</dd>
            </div>
          </dl>
          <Button className="mt-6" onClick={() => navigate('/add-coverage')}>
            Start application
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Card>

        <Card className="border-lifecor-navy/10">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <Shield className="h-3 w-3" /> Your information is secure
          </div>
          <h3 className="mt-3 text-sm font-semibold text-gray-900">Quote summary</h3>
          <p className="metric-value-lg metric-value-accent mt-2">
            {formatCurrency(premium)}
            <span className="text-base font-normal text-gray-400"> /month</span>
          </p>
          <p className="text-xs text-gray-500">{formatCurrency(500000)} Simplified Issue Life</p>
        </Card>
      </div>
    </div>
  )
}
