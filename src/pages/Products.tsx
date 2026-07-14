import { ArrowRight, Check, HeartHandshake, Home, Shield } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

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

const cardBase =
  'flex flex-col rounded-[20px] bg-[#FDFCF8] p-7 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'

export function ProductsPage() {
  const navigate = useNavigate()

  return (
    <div className="animate-fade-in mx-auto max-w-[1152px] space-y-8 py-2">
      <div className="max-w-[720px]">
        <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">Products</p>
        <h1 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#0A140E] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
          Products
        </h1>
        <p className="mt-2 text-base leading-6 text-[#4D5950]">
          Simple protection built to be easy to understand, quick to buy, and priced to last.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {PRODUCTS.map((product) => {
          const Icon = product.icon
          return (
            <div
              key={product.name}
              className={`${cardBase} border ${
                product.highlight ? 'border-[rgba(244,102,34,0.7)]' : 'border-[rgba(220,215,205,0.7)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(236,231,221,0.6)]">
                  <Icon className="h-5 w-5 text-[#163824]" strokeWidth={1.67} />
                </div>
                {product.highlight && (
                  <span className="rounded-full border border-[#CCDDCC] bg-[rgba(204,221,204,0.2)] px-2.5 py-1 text-[10px] font-semibold leading-[15px] text-[#163824]">
                    Most popular
                  </span>
                )}
              </div>

              <h2 className="mt-5 font-display text-2xl font-semibold leading-8 tracking-[-0.6px] text-[#0A140E]">
                {product.name}
              </h2>
              <p className="mt-1 text-sm leading-5 text-[#4D5950]">{product.tagline}</p>

              <dl className="mt-6 flex-1 space-y-5 text-sm">
                <div>
                  <dt className="text-[10.88px] font-semibold tracking-[1.5232px] text-[#4D5950] uppercase">
                    Who it's for
                  </dt>
                  <dd className="mt-1.5 leading-5 text-[rgba(10,20,14,0.85)]">{product.who}</dd>
                </div>
                <div>
                  <dt className="text-[10.88px] font-semibold tracking-[1.5232px] text-[#4D5950] uppercase">
                    How much coverage
                  </dt>
                  <dd className="mt-1.5 leading-5 text-[rgba(10,20,14,0.85)]">{product.coverage}</dd>
                </div>
                <div>
                  <dt className="text-[10.88px] font-semibold tracking-[1.5232px] text-[#4D5950] uppercase">
                    How approval works
                  </dt>
                  <dd className="mt-1.5 leading-5 text-[rgba(10,20,14,0.85)]">{product.approval}</dd>
                </div>
                <div className="flex items-start gap-2 rounded-2xl bg-[rgba(236,231,221,0.4)] px-4 py-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#163824]" strokeWidth={1.33} />
                  <dd className="leading-5 text-[rgba(10,20,14,0.85)]">{product.pricing}</dd>
                </div>
              </dl>

              <button
                onClick={() => navigate('/add-coverage')}
                className={`mt-6 flex h-10 w-full items-center justify-center gap-1.5 rounded-full px-4 text-sm font-medium transition ${
                  product.highlight
                    ? 'bg-[#FF2200] text-[#FCFCFC] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] hover:bg-[#e01e00]'
                    : 'border border-[#DCD7CD] bg-[#F9F3E6] text-[#0A140E] hover:border-[#FF2200]/40'
                }`}
              >
                Get a quote <ArrowRight className="h-4 w-4" strokeWidth={1.33} />
              </button>
            </div>
          )
        })}
      </div>

      <div className="flex justify-stretch pt-0 sm:justify-end">
        <div className="flex w-full flex-col gap-3 rounded-[20px] border border-[rgba(220,215,205,0.7)] bg-[#FDFCF8] p-4 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] sm:w-auto sm:flex-row sm:items-center">
          <button
            onClick={() => navigate('/support')}
            className="flex h-11 w-full items-center justify-center rounded-full border border-[#DCD7CD] bg-[#F9F3E6] px-5 text-sm font-medium text-[#0A140E] transition hover:border-[#FF2200]/40 sm:h-[41.6px] sm:w-auto"
          >
            Talk to Jessica
          </button>
          <button
            onClick={() => navigate('/add-coverage')}
            className="flex h-11 w-full items-center justify-center rounded-full bg-[#FF2200] px-5 text-sm font-medium text-[#FCFCFC] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] transition hover:bg-[#e01e00] sm:h-10 sm:w-auto"
          >
            Get covered in minutes
          </button>
        </div>
      </div>
    </div>
  )
}
