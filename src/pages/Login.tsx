import { ArrowRight, Lock, Shield } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { useApp } from '@/context/AppContext'

export function LoginPage() {
  const { login, addToast } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('john.doe@email.com')
  const [password, setPassword] = useState('password')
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
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 flex-col justify-between bg-lifecor-navy p-12 lg:flex">
        <div className="flex items-center gap-3">
          <img src="/brand/lifecor-icon.png" alt="" className="h-10 w-10 rounded-sm" />
          <span className="font-serif text-xl font-semibold tracking-[0.15em] text-white">
            LIFECOR
          </span>
        </div>
        <div>
          <h1 className="font-serif text-4xl leading-tight font-semibold text-white">
            Your entire relationship with your life insurance carrier on one screen.
          </h1>
          <p className="mt-4 max-w-md text-lg text-white/70">
            Simple protection. Fast decisioning. Someone who picks up 24/7.
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md animate-fade-in">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <img src="/brand/lifecor-icon.png" alt="" className="h-9 w-9 rounded-sm" />
            <span className="font-serif text-lg font-semibold tracking-widest">LIFECOR</span>
          </div>

          <h2 className="page-title">Sign in to your portal</h2>
          <p className="page-lead">
            Manage your coverage, beneficiaries, and payments.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
              />
            </div>
            <Button type="submit" loading={loading} className="w-full">
              Sign in
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Lock className="h-3 w-3" /> Encrypted
            </span>
            <span className="flex items-center gap-1">
              <Shield className="h-3 w-3" /> SOC 2 Compliant
            </span>
          </div>

          <p className="mt-8 text-center text-xs text-gray-400">
            Demo: use any credentials to sign in
          </p>
        </div>
      </div>
    </div>
  )
}
