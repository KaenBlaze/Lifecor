import { ArrowRight, Heart, Home, Shield } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

type Product = {
  name: string
  description: string
  coverage: string
  term: string
  issueType: string
  icon: LucideIcon
  available: boolean
}

const products: Product[] = [
  {
    name: 'Simplified Issue Life',
    description:
      'Term life coverage with fast underwriting. No medical exam for most applicants. Rates lock at issue and never increase.',
    coverage: '$100,000 – $1,000,000',
    term: '10, 15, 20, or 30 years',
    issueType: 'Simplified',
    icon: Shield,
    available: true,
  },
  {
    name: 'Final Expense',
    description:
      'Whole life coverage to help your family pay funeral costs and other end-of-life expenses. Smaller face amounts with simplified underwriting.',
    coverage: '$5,000 – $35,000',
    term: 'Whole life',
    issueType: 'Simplified',
    icon: Heart,
    available: false,
  },
  {
    name: 'Mortgage Protection',
    description:
      'Term coverage designed to help pay off your mortgage if something happens to you. Coverage can align with your remaining loan balance.',
    coverage: 'Matches mortgage balance',
    term: '10, 15, 20, or 30 years',
    issueType: 'Simplified',
    icon: Home,
    available: false,
  },
]

export function ProductsPage() {
  const navigate = useNavigate()

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        title="Products"
        description="Life insurance built for speed, clarity, and long-term protection."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {products.map((product) => {
          const Icon = product.icon
          return (
            <Card key={product.name} className="border-l-4 border-l-lifecor-navy">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-orange-50 p-2.5">
                  <Icon className="h-5 w-5 text-lifecor-orange" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-serif text-xl font-semibold text-gray-900">
                      {product.name}
                    </h2>
                    {!product.available && (
                      <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium tracking-wide text-gray-500 uppercase">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{product.description}</p>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between border-b border-gray-50 py-2">
                      <dt className="text-gray-500">Coverage range</dt>
                      <dd className="text-right font-medium">{product.coverage}</dd>
                    </div>
                    <div className="flex justify-between border-b border-gray-50 py-2">
                      <dt className="text-gray-500">Term options</dt>
                      <dd className="font-medium">{product.term}</dd>
                    </div>
                    <div className="flex justify-between py-2">
                      <dt className="text-gray-500">Issue type</dt>
                      <dd className="font-medium">{product.issueType}</dd>
                    </div>
                  </dl>
                  {product.available ? (
                    <Button className="mt-4" onClick={() => navigate('/add-coverage')}>
                      Get a quote
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => navigate('/support')}
                    >
                      Learn more
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
