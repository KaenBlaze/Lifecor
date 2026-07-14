import { ArrowRight, BadgeCheck } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { LifecorIcon } from '@/components/ui/LifecorIcon'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'

const FEATURES = [
  'Bank-level 256-bit encryption',
  'No medical exam, no surprises',
  '24/7 concierge · avg reply 42 sec',
]

export function LoginPage() {
  const { login, addToast } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('member@lifecor.us')
  const [password, setPassword] = useState('demo-password')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const ok = await login(email, password)
    setLoading(false)
    if (ok) {
      addToast('success', 'Welcome back, John!')
      navigate('/')
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F3E6] lg:flex-row">
      {/* Left brand panel — Figma: linear-gradient(135deg, #163824 → #002112) */}
      <aside
        className="relative flex flex-col overflow-hidden text-[#F9F5EA] lg:min-h-screen lg:w-1/2"
        style={{ background: 'linear-gradient(135deg, #163824 0%, #002112 100%)' }}
      >
        {/* Decorative rings + glow (Figma absolute containers) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <div
            className="absolute rounded-full border border-white/10"
            style={{ width: 576, height: 576, left: '49.6%', top: -160 }}
          />
          <div
            className="absolute rounded-full border border-white/10"
            style={{ width: 288, height: 288, left: '75.3%', top: 96 }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 160,
              height: 160,
              left: '62.5%',
              top: 256,
              background: 'rgba(244, 102, 34, 0.25)',
              filter: 'blur(64px)',
            }}
          />
        </div>

        <div className="relative z-10 flex flex-1 flex-col px-6 py-6 sm:px-10 sm:py-8 lg:px-10 lg:py-10">
          {/* Logo row */}
          <a href="/login" className="inline-flex items-center gap-2.5 self-start" aria-label="Lifecor">
            <LifecorIcon className="h-10 w-10 sm:h-[41px] sm:w-[42px]" />
            <span className="font-serif text-[1.75rem] leading-none tracking-[-0.7px] text-[#F9F5EA] uppercase sm:text-[2rem]">
              Lifecor
            </span>
          </a>

          {/* Hero copy — compact on mobile, Figma bottom stack on desktop */}
          <div className="mt-6 flex flex-1 flex-col justify-end sm:mt-10 lg:mt-0">
            <div className="max-w-[512px]">
              <span className="inline-flex h-6 items-center rounded-full bg-white/10 px-3 text-xs font-medium tracking-[1.68px] text-[#FF2000] uppercase">
                Members only
              </span>

              <h1 className="mt-3 font-display text-[1.75rem] font-semibold leading-[1.05] tracking-[-1.2px] text-[#F9F5EA] sm:mt-4 sm:text-[2.75rem] lg:text-[48px] lg:leading-[46px]">
                Life insurance, built the way you&apos;d want it.
              </h1>

              <p className="mt-3 hidden max-w-[512px] text-base leading-6 text-[#F9F5EA]/75 sm:mt-4 sm:block">
                Manage your policy, add beneficiaries, review payments, and talk to a real human in
                seconds. All in one place.
              </p>

              <ul className="mt-5 hidden space-y-3 sm:mt-8 sm:block">
                {FEATURES.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm leading-5 text-[#F9F5EA]/85"
                  >
                    <BadgeCheck className="h-4 w-4 shrink-0 text-[#FF2000]" strokeWidth={1.75} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-6 hidden text-xs leading-4 text-[#F9F5EA]/50 sm:mt-10 sm:block lg:mt-10">
              © 2026 Lifecor · Building America&apos;s next generation life insurance carrier.
            </p>
          </div>
        </div>
      </aside>

      {/* Right sign-in panel */}
      <main className="flex flex-1 items-center justify-center bg-[#F9F3E6] px-5 py-8 sm:px-8 sm:py-12 lg:w-1/2 lg:px-6 lg:py-12">
        <div className="w-full max-w-[384px] animate-fade-in">
          <h2 className="font-display text-[1.625rem] font-semibold leading-tight tracking-[-0.75px] text-[#0A140E] sm:text-[30px] sm:leading-9">
            Welcome back.
          </h2>
          <p className="mt-2 text-sm leading-5 text-[#4D5950]">
            Sign in to manage your Lifecor policy.
          </p>

          <form onSubmit={handleSubmit} className="mt-8">
            <div>
              <Label
                htmlFor="email"
                className="mb-1.5 text-xs font-semibold tracking-[1.44px] text-[#4D5950]"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={cn(
                  'h-12 rounded-2xl border-[#DCD7CD] bg-[#FDFCF8] px-4 text-base text-[#0A140E] shadow-none md:h-[45.6px] md:text-sm',
                  'focus-visible:border-[#163824] focus-visible:ring-[#163824]/15',
                )}
              />
            </div>

            <div className="mt-4">
              <Label
                htmlFor="password"
                className="mb-1.5 text-xs font-semibold tracking-[1.44px] text-[#4D5950]"
              >
                Password
              </Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={cn(
                  'h-12 rounded-2xl border-[#DCD7CD] bg-[#FDFCF8] px-4 text-base text-[#0A140E] shadow-none md:h-[45.6px] md:text-sm',
                  'focus-visible:border-[#163824] focus-visible:ring-[#163824]/15',
                )}
              />
            </div>

            <Button
              type="submit"
              loading={loading}
              className={cn(
                'mt-4 h-11 w-full gap-2 rounded-full bg-[#163824] px-4 text-sm font-medium text-[#F9F5EA]',
                'shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)]',
                'hover:bg-[#1a4530] active:scale-[0.99]',
              )}
            >
              Sign in
              {!loading && <ArrowRight className="h-4 w-4" strokeWidth={1.75} />}
            </Button>
          </form>

          <p className="mt-8 text-center text-xs leading-4 text-[#4D5950]">
            Protected by 256-bit encryption. By continuing you agree to our Terms &amp; Privacy
            Policy.
          </p>
        </div>
      </main>
    </div>
  )
}
