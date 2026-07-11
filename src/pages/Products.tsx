import { ArrowRight, Check, HeartHandshake, Home, Shield } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'

interface ProductDef {
  name: string
  tagline: string
  icon: LucideIcon
  who: string
  coverage: string
  approval: string
  pricing: string
  highlight?: boolean
}

const PRODUCTS: ProductDef[] = [
  {
    name: 'Term Life',
    tagline: 'Simplified Issue Term',
    icon: Shield,
    who: 'Families who want the most protection per dollar during their working years.',
    coverage: '$100K – $2M · 10, 20, or 30-year terms',
    approval: 'Digital application, no medical exam. Instant or accelerated decision for eligible applicants.',
    pricing: 'From $25.22/mo · rate locked at issue and never increases',
    highlight: true,
  },
  {
    name: 'Final Expense',
    tagline: 'Whole life for end-of-life costs',
    icon: HeartHandshake,
    who: 'Adults 50+ who want to cover funeral, medical, and small final costs without burdening family.',
    coverage: '$5K – $50K · level or graded benefit',
    approval: 'Simplified underwriting with a few health questions. Graded benefit options for broader eligibility.',
    pricing: 'Affordable monthly premiums · coverage that never expires',
  },
  {
    name: 'Mortgage Protection',
    tagline: 'Protect your home and family',
    icon: Home,
    who: 'Homeowners who want their mortgage paid off if their income disappears.',
    coverage: 'Aligned to your mortgage balance · decreasing or level term',
    approval: 'Straightforward digital application tied to your homeownership profile.',
    pricing: 'Priced to your loan term · lock in coverage while rates are low',
  },
]

export function ProductsPage() {
  const navigate = useNavigate()

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        title="Products"
        description="Simple protection built to be easy to understand, quick to buy, and priced to last."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {PRODUCTS.map((product) => {
          const Icon = product.icon
          return (
            <Card
              key={product.name}
              className={`flex flex-col ${product.highlight ? 'border-lifecor-orange/30 ring-1 ring-lifecor-orange/10' : ''}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-lg bg-lifecor-cream/70 p-2.5">
                  <Icon className="h-6 w-6 text-lifecor-navy" />
                </div>
                {product.highlight && <Badge status="Active" label="Most popular" />}
              </div>

              <h2 className="mt-4 font-serif text-xl font-semibold text-gray-900">
                {product.name}
              </h2>
              <p className="form-hint mt-0.5">{product.tagline}</p>

              <dl className="mt-5 flex-1 space-y-4 text-sm">
                <div>
                  <dt className="metric-label">Who it's for</dt>
                  <dd className="mt-1 leading-relaxed text-gray-600">{product.who}</dd>
                </div>
                <div>
                  <dt className="metric-label">How much coverage</dt>
                  <dd className="mt-1 leading-relaxed text-gray-600">{product.coverage}</dd>
                </div>
                <div>
                  <dt className="metric-label">How approval works</dt>
                  <dd className="mt-1 leading-relaxed text-gray-600">{product.approval}</dd>
                </div>
                <div className="flex items-start gap-2 rounded-lg bg-lifecor-cream/50 px-3 py-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-success" />
                  <dd className="leading-relaxed text-gray-700">{product.pricing}</dd>
                </div>
              </dl>

              <Button
                variant={product.highlight ? 'primary' : 'outline'}
                className="mt-6 w-full"
                onClick={() => navigate('/add-coverage')}
              >
                Get a quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Card>
          )
        })}
      </div>

      <Card className="bg-lifecor-navy text-white">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-lg font-semibold">Not sure which is right for you?</h2>
            <p className="mt-1 text-sm text-white/70">
              Get a personalized quote in minutes, or talk to Jessica anytime — 24/7.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate('/jessica')}>
              Talk to Jessica
            </Button>
            <Button onClick={() => navigate('/add-coverage')}>Get covered in minutes</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
