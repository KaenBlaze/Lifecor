import { FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useApp } from '@/context/AppContext'
import { formatCurrency, formatDate } from '@/data/mock'

export function ApplicationsPage() {
  const { policy, policies } = useApp()
  const navigate = useNavigate()

  const applications = [
    {
      id: policy.policyNumber,
      product: policy.product,
      coverage: policy.faceAmount,
      premium: policy.monthlyPremium,
      status: policy.status,
      submitted: policy.issueDate,
      label: 'Primary policy',
    },
    ...policies
      .filter((p) => p.policyNumber !== policy.policyNumber)
      .map((p) => ({
        id: p.policyNumber,
        product: p.product,
        coverage: p.faceAmount,
        premium: p.monthlyPremium,
        status: p.status,
        submitted: p.issueDate,
        label: 'Additional coverage',
      })),
  ]

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageHeader
          className="mb-0"
          title="Applications"
          description="Track submitted applications and underwriting decisions."
        />
        <Button onClick={() => navigate('/add-coverage')}>New application</Button>
      </div>

      <div className="space-y-4">
        {applications.map((app) => (
          <Card key={app.id} className="border-l-4 border-l-lifecor-navy">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-orange-50 p-2.5">
                  <FileText className="h-5 w-5 text-lifecor-orange" />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-wide text-gray-500 uppercase">
                    {app.label}
                  </p>
                  <h2 className="font-serif text-lg font-semibold text-gray-900">{app.product}</h2>
                  <p className="mt-1 text-sm text-gray-500">Application {app.id}</p>
                </div>
              </div>
              <Badge status={app.status} />
            </div>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-4">
              <div>
                <dt className="text-gray-500">Coverage</dt>
                <dd className="font-medium">{formatCurrency(app.coverage)}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Premium</dt>
                <dd className="font-semibold text-lifecor-orange">
                  {formatCurrency(app.premium)}/mo
                </dd>
              </div>
              <div>
                <dt className="text-gray-500">Submitted</dt>
                <dd className="font-medium">{formatDate(app.submitted)}</dd>
              </div>
              <div>
                <dt className="text-gray-500">Status</dt>
                <dd className="font-medium">{app.status}</dd>
              </div>
            </dl>
          </Card>
        ))}
      </div>
    </div>
  )
}
