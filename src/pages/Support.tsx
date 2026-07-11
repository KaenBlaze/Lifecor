import {
  Clock,
  FileText,
  Headphones,
  HelpCircle,
  Mail,
  MessageCircle,
  Phone,
  Shield,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useApp } from '@/context/AppContext'

const faqs = [
  {
    q: 'How do I change my beneficiary?',
    a: 'Go to Beneficiaries to edit details, or ask Jessica to update your beneficiary for you.',
  },
  {
    q: 'When is my next payment due?',
    a: 'Check Payments for your autopay schedule and payment history. Your next due date is shown on the dashboard.',
  },
  {
    q: 'Can I add more coverage?',
    a: 'Yes. Use Add Coverage to apply for additional protection without affecting your current policy.',
  },
  {
    q: 'How do I download my policy documents?',
    a: 'Open My Coverage and use the Documents section to download your policy contract and coverage summary.',
  },
  {
    q: 'What if I want to cancel my policy?',
    a: 'Start the cancellation flow from My Coverage. You can also talk to Jessica first about your options.',
  },
]

const quickLinks = [
  { label: 'View my coverage', path: '/coverage', icon: Shield },
  { label: 'Payment history', path: '/payments', icon: FileText },
  { label: 'Talk to Jessica', path: '/jessica', icon: MessageCircle },
]

export function SupportPage() {
  const navigate = useNavigate()
  const { user, policy, paymentMethod } = useApp()

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        title="Support"
        description="Get help with your coverage, payments, and account."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-sm font-semibold text-gray-900">Your account at a glance</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-lg bg-lifecor-cream/50 p-4">
                <dt className="text-xs text-gray-500">Policyholder</dt>
                <dd className="mt-1 font-medium text-gray-900">{user.name}</dd>
              </div>
              <div className="rounded-lg bg-lifecor-cream/50 p-4">
                <dt className="text-xs text-gray-500">Active policy</dt>
                <dd className="mt-1 font-medium text-gray-900">{policy.policyNumber}</dd>
              </div>
              <div className="rounded-lg bg-lifecor-cream/50 p-4">
                <dt className="text-xs text-gray-500">Next payment</dt>
                <dd className="mt-1 font-medium text-gray-900">
                  {paymentMethod.brand} ••{paymentMethod.last4}
                </dd>
              </div>
              <div className="rounded-lg bg-lifecor-cream/50 p-4">
                <dt className="text-xs text-gray-500">Autopay</dt>
                <dd className="mt-1 font-medium text-gray-900">
                  {paymentMethod.autopay ? 'Enabled' : 'Disabled'}
                </dd>
              </div>
            </dl>
          </Card>

          <Card className="p-6">
            <h2 className="font-serif text-lg font-semibold text-gray-900">Common questions</h2>
            <dl className="mt-4 space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                  <dt className="flex items-start gap-2 font-medium text-gray-900">
                    <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-orange" />
                    {faq.q}
                  </dt>
                  <dd className="mt-2 pl-6 text-sm text-gray-600">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="p-5">
            <Phone className="h-5 w-5 text-lifecor-orange" />
            <h2 className="mt-3 font-semibold text-gray-900">Phone</h2>
            <p className="mt-1 text-sm text-gray-600">1-800-555-LIFE</p>
            <p className="mt-2 text-xs text-gray-500">Mon–Fri, 8am–8pm CT</p>
            <p className="text-xs text-gray-400">Sat, 9am–1pm CT</p>
          </Card>
          <Card className="p-5">
            <Mail className="h-5 w-5 text-lifecor-orange" />
            <h2 className="mt-3 font-semibold text-gray-900">Email</h2>
            <p className="mt-1 text-sm text-gray-600">support@lifecor.com</p>
            <p className="mt-2 text-xs text-gray-400">Response within 1 business day</p>
          </Card>
          <Card className="border-lifecor-navy/10 bg-orange-50/20 p-5">
            <Headphones className="h-5 w-5 text-lifecor-orange" />
            <h2 className="mt-3 font-semibold text-gray-900">Jessica</h2>
            <p className="mt-1 text-sm text-gray-600">24/7 virtual assistant for policy questions</p>
            <Button variant="secondary" className="mt-4 w-full" onClick={() => navigate('/jessica')}>
              <MessageCircle className="h-4 w-4" />
              Talk to Jessica
            </Button>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold text-gray-900">Quick links</h2>
            <ul className="mt-3 space-y-2">
              {quickLinks.map(({ label, path, icon: Icon }) => (
                <li key={path}>
                  <button
                    onClick={() => navigate(path)}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-lifecor-orange"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Clock className="h-3.5 w-3.5" />
              Average wait time: under 2 minutes
            </div>
            <p className="mt-2 text-xs text-gray-400">
              For claims or underwriting questions, have your policy number ready.
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
