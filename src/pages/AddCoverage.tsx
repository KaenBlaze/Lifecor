import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  Clock,
  Download,
  PenLine,
  Shield,
  Sparkles,
} from 'lucide-react'
import { Fragment, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Toggle } from '@/components/ui/Toggle'
import { UnderwritingProgress } from '@/components/ui/UnderwritingProgress'
import { useApp } from '@/context/AppContext'
import {
  AUTHORIZATIONS,
  COVERAGE_GOALS,
  DEFAULT_NEED_INPUTS,
  DEFAULT_OFFSET_INPUTS,
  HEALTH_FLOW,
  UNDERWRITING_CHECKS,
  calculateCoverageNeed,
  calculatePremium,
  formatCurrency,
  formatDate,
  suggestTermLength,
} from '@/data/mock'
import type { CoverageNeedInputs, CoverageOffsetInputs, HealthQuestion } from '@/data/mock'
import type { Policy } from '@/types'

const STEPS = ['Goal', 'Calculator', 'Plan', 'Your Info', 'Health', 'Beneficiaries', 'Authorize', 'Payment']

type Phase = 'form' | 'processing' | 'decision' | 'done'

const NEED_FIELDS: { key: keyof CoverageNeedInputs; label: string }[] = [
  { key: 'annualIncome', label: 'Annual income' },
  { key: 'mortgageBalance', label: 'Mortgage balance' },
  { key: 'otherDebts', label: 'Other debts' },
  { key: 'educationExpenses', label: 'Education / family expenses' },
  { key: 'finalExpenses', label: 'Final expenses' },
]

const OFFSET_FIELDS: { key: keyof CoverageOffsetInputs; label: string }[] = [
  { key: 'existingLife', label: 'Existing life insurance' },
  { key: 'employerCoverage', label: 'Employer-provided coverage' },
  { key: 'savings', label: 'Savings available' },
  { key: 'investments', label: 'Investments available' },
  { key: 'otherProtection', label: 'Other household protection' },
]

export function AddCoveragePage() {
  const { user, beneficiaries, paymentMethod, addPolicy, addToast } = useApp()
  const navigate = useNavigate()
  const [phase, setPhase] = useState<Phase>('form')
  const [step, setStep] = useState(0)

  // Step 0 - goal
  const [goal, setGoal] = useState('income')
  const selectedGoal = COVERAGE_GOALS.find((g) => g.key === goal) ?? COVERAGE_GOALS[0]

  // Step 1 - calculator
  const [needs, setNeeds] = useState<CoverageNeedInputs>(DEFAULT_NEED_INPUTS)
  const [offsets, setOffsets] = useState<CoverageOffsetInputs>(DEFAULT_OFFSET_INPUTS)
  const calc = useMemo(() => calculateCoverageNeed(needs, offsets), [needs, offsets])
  const [coverage, setCoverage] = useState(500000)
  const [termLength, setTermLength] = useState(suggestTermLength(user.age))
  const [monthlyBudget, setMonthlyBudget] = useState('')
  const [calcApplied, setCalcApplied] = useState(false)

  // Step 2 - plan
  const [tobacco, setTobacco] = useState(user.tobacco)

  // Step 3 - personal info
  const [info, setInfo] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    dob: user.dob,
    address: user.address,
    city: user.city,
    state: user.state,
    zip: user.zip,
    gender: user.gender,
    ssn: '***-**-1234',
  })

  // Step 4 - health (adaptive)
  const [healthQueue, setHealthQueue] = useState<HealthQuestion[]>(HEALTH_FLOW)
  const [hIdx, setHIdx] = useState(0)
  const [, setAnswers] = useState<Record<string, string | boolean>>({})
  const [measure, setMeasure] = useState({ feet: '5', inches: '10', weight: '175' })
  /** Prevents double-clicks from answering the current and next question in one gesture. */
  const healthAnswerLock = useRef(false)

  // Step 5 - beneficiaries & ownership
  const [useSameBeneficiaries, setUseSameBeneficiaries] = useState(true)
  const [owner, setOwner] = useState('self')
  const [payer, setPayer] = useState('self')

  // Step 6 - authorizations & e-signature
  const [auths, setAuths] = useState<Record<string, boolean>>({})
  const [signature, setSignature] = useState('')

  // Step 7 - payment
  const [billingFrequency, setBillingFrequency] = useState<'Monthly' | 'Quarterly' | 'Annually'>('Monthly')
  const [autopay, setAutopay] = useState(true)
  const [paymentAuthorized, setPaymentAuthorized] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const [issued, setIssued] = useState<Policy | null>(null)

  const age = user.age
  const premium = calculatePremium(coverage, age, tobacco)
  const allAuthsChecked = AUTHORIZATIONS.every((a) => auths[a.id])
  const currentHealth = healthQueue[hIdx]

  const applyRecommended = () => {
    setCoverage(calc.recommended)
    setCalcApplied(true)
  }

  const answerHealth = (value: string | boolean) => {
    // A second click from a double-tap can land on the newly rendered next
    // question and advance twice. Lock until the pointer cycle settles.
    if (healthAnswerLock.current) return
    healthAnswerLock.current = true
    window.setTimeout(() => {
      healthAnswerLock.current = false
    }, 320)

    const q = healthQueue[hIdx]
    if (!q) {
      healthAnswerLock.current = false
      return
    }

    setAnswers((prev) => ({ ...prev, [q.id]: value }))

    let nextQueue = healthQueue
    if (q.kind === 'yesno' && value === true && q.followUps?.length) {
      const alreadyInserted = healthQueue.some((item) => item.id === q.followUps![0].id)
      if (!alreadyInserted) {
        // Cap total screens under 40 even when adaptive follow-ups insert.
        const room = Math.max(0, 39 - healthQueue.length)
        const toInsert = q.followUps.slice(0, room)
        if (toInsert.length) {
          nextQueue = [
            ...healthQueue.slice(0, hIdx + 1),
            ...toInsert,
            ...healthQueue.slice(hIdx + 1),
          ]
          setHealthQueue(nextQueue)
        }
      }
    }

    // Advance exactly one question (functional update avoids stale +2 races).
    if (hIdx + 1 < nextQueue.length) {
      setHIdx((i) => i + 1)
    } else {
      setStep(5)
    }
  }

  const goNext = () => {
    if (step === 1 && !calcApplied) return applyRecommended()
    if (step === 6) {
      if (!allAuthsChecked) return addToast('error', 'Please review and accept all authorizations')
      if (signature.trim().length < 3) return addToast('error', 'Please type your full name to sign')
    }
    if (step === 7) return submit()
    setStep((s) => s + 1)
  }

  const goBack = () => {
    if (step === 0) return navigate(-1)
    if (step === 4 && hIdx > 0) return setHIdx((i) => i - 1)
    setStep((s) => s - 1)
  }

  const submit = async () => {
    if (!paymentAuthorized) return addToast('error', 'Please authorize the first payment')
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 600))
    setSubmitting(false)
    setPhase('processing')
  }

  const finalize = () => {
    const policyNumber = `POL-${1000 + Math.floor(Math.random() * 9000)}`
    const newPolicy: Policy = {
      policyNumber,
      product: selectedGoal.product,
      faceAmount: coverage,
      monthlyPremium: premium,
      termLength,
      issueDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      issueType: 'Simplified',
      paymentMode: billingFrequency,
      benefits: 'Level Benefit',
    }
    addPolicy(newPolicy)
    setIssued(newPolicy)
    setPhase('done')
    addToast('success', 'Your coverage is active!')
  }

  // ── Processing ──
  if (phase === 'processing') {
    return <UnderwritingProgress onComplete={() => setPhase('decision')} applicantName={info.name} />
  }

  // ── Decision ──
  if (phase === 'decision') {
    return (
      <div className="mx-auto max-w-3xl animate-fade-in space-y-5 py-2">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">Underwriting decision</p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.75px] text-[#163824]">Instantly Eligible</h1>
          <p className="mt-1 text-sm text-[#4D5950]">Your application was approved using verified data and risk rules.</p>
        </div>
        <Panel>
          <h3 className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">Automated underwriting results</h3>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {UNDERWRITING_CHECKS.map((c) => (
              <div key={c.name} className="rounded-2xl border border-[rgba(220,215,205,0.7)] bg-[#F9F3E6] p-3 text-center">
                {c.status === 'passed' ? <CheckCircle className="mx-auto h-5 w-5 text-lifecor-success" /> : <Clock className="mx-auto h-5 w-5 text-lifecor-warning" />}
                <p className="mt-2 text-xs font-medium text-[#0A140E]">{c.name}</p>
                <p className={`text-xs ${c.status === 'passed' ? 'text-lifecor-success' : 'text-lifecor-warning'}`}>{c.status === 'passed' ? 'Passed' : 'Review'}</p>
              </div>
            ))}
          </div>
        </Panel>
        <div className="rounded-[20px] bg-[#163824] p-6 text-[#F9F5EA] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]">
          <div className="grid gap-4 sm:grid-cols-2">
            <SummaryTile label="Coverage" value={formatCurrency(coverage)} />
            <SummaryTile label="Premium" value={`${formatCurrency(premium)}/mo`} accent />
            <SummaryTile label="Term" value={`${termLength} years`} />
            <SummaryTile label="Issue type" value="Simplified" />
          </div>
        </div>
        <OrangeButton className="w-full justify-center" onClick={finalize}>
          Continue to confirmation <ArrowRight className="h-4 w-4" />
        </OrangeButton>
      </div>
    )
  }

  // ── Confirmation ──
  if (phase === 'done' && issued) {
    return (
      <div className="mx-auto max-w-2xl animate-fade-in space-y-5 py-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#ECE7DD]">
          <CheckCircle className="h-9 w-9 text-[#163824]" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-semibold tracking-[-0.75px] text-[#0A140E]">You're covered!</h1>
          <p className="mt-1 text-sm text-[#4D5950]">Your new policy is active. Faster. Smarter. Easier.</p>
        </div>
        <Panel className="text-left">
          <div className="grid gap-4 sm:grid-cols-2">
            <SummaryTile label="Coverage amount" value={formatCurrency(issued.faceAmount)} dark />
            <SummaryTile label="Monthly premium" value={`${formatCurrency(issued.monthlyPremium)} locked`} dark />
            <SummaryTile label="Policy number" value={issued.policyNumber} dark />
            <SummaryTile label="Effective date" value={formatDate(issued.issueDate)} dark />
          </div>
        </Panel>
        <div className="grid gap-3 sm:grid-cols-2">
          <Button variant="outline" className="w-full" onClick={() => navigate('/policy')}><Shield className="h-4 w-4" /> View policy</Button>
          <Button variant="outline" className="w-full" onClick={() => addToast('info', 'Downloading policy contract...')}><Download className="h-4 w-4" /> Download policy</Button>
        </div>
        <OrangeButton className="w-full justify-center" onClick={() => navigate('/')}>Go to dashboard</OrangeButton>
      </div>
    )
  }

  // ── Form ──
  return (
    <div className="animate-fade-in mx-auto max-w-[1152px] space-y-8 py-2">
      <Header />

      {/* Stepper */}
      <div>
        <div className="flex items-start">
          {STEPS.map((label, i) => {
            const done = i < step
            const active = i === step
            return (
              <Fragment key={label}>
                <div className="flex min-w-0 flex-col items-center">
                  <div
                    className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                      done
                        ? 'bg-[#163824] text-[#F9F5EA]'
                        : active
                          ? 'bg-[#FF2200] text-[#FCFCFC] shadow-[0px_2.2px_6.6px_rgba(15,25,18,0.06),0px_26.4px_52.8px_-22px_rgba(15,25,18,0.18)] scale-[1.1]'
                          : 'bg-[#ECE7DD] text-[#4D5950]'
                    }`}
                  >
                    {done ? <Check className="h-4 w-4" strokeWidth={2.5} /> : i + 1}
                  </div>
                  <span
                    className={`mt-1.5 hidden max-w-[4.5rem] truncate text-center text-[11px] font-medium leading-4 sm:block sm:max-w-none ${
                      active ? 'text-[#FF2200]' : done ? 'text-[#163824]' : 'text-[#4D5950]'
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`mx-1 mt-[17px] h-px min-w-[8px] flex-1 ${i < step ? 'bg-[#163824]' : 'bg-[#DCD7CD]'}`} />
                )}
              </Fragment>
            )
          })}
        </div>
        <p className="mt-3 text-xs font-medium text-[#4D5950] sm:hidden">
          Step {step + 1} of 8 · {STEPS[step]}
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_434px]">
        {/* Left - form */}
        <div className="order-2 min-w-0 lg:order-1">
          {/* STEP 0 - Goal / product */}
          {step === 0 && (
            <Panel className="space-y-4">
              <SectionHead title="What are you protecting?" lead="This helps us recommend the right product and amount." />
              <div className="space-y-3">
                {COVERAGE_GOALS.map((g) => (
                  <button
                    key={g.key}
                    onClick={() => setGoal(g.key)}
                    className={`flex w-full items-start justify-between gap-3 rounded-[20px] border-[1.6px] p-5 text-left transition ${goal === g.key ? 'border-[#FF2200] bg-[rgba(244,102,34,0.05)]' : 'border-[#DCD7CD] bg-[#F9F3E6] hover:border-[#FF2200]/50'}`}
                  >
                    <div>
                      <p className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">{g.label}</p>
                      <p className="mt-0.5 text-xs leading-4 text-[#4D5950]">{g.description}</p>
                      <p className="mt-1.5 text-xs font-medium text-[#163824]">{g.product}</p>
                    </div>
                    {goal === g.key && <Check className="mt-1 h-5 w-5 shrink-0 text-[#FF2200]" strokeWidth={2.5} />}
                  </button>
                ))}
              </div>
            </Panel>
          )}

          {/* STEP 1 - Calculator */}
          {step === 1 && (
            <div className="space-y-4">
              <Panel>
                <SectionHead title="How much coverage do you need?" lead="Answer a few questions and we'll recommend a range." />
                <p className="mt-4 text-[11.2px] font-semibold tracking-[1.568px] text-[#4D5950] uppercase">What you'd want to cover</p>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {NEED_FIELDS.map((f) => (
                    <MoneyField key={f.key} label={f.label} value={needs[f.key]} onChange={(v) => setNeeds({ ...needs, [f.key]: v })} />
                  ))}
                  <div>
                    <Label>Years of income to replace</Label>
                    <input type="number" min={0} max={40} value={needs.yearsToReplace} onChange={(e) => setNeeds({ ...needs, yearsToReplace: Number(e.target.value) })} className={inputCls} />
                  </div>
                </div>
                <p className="mt-5 text-[11.2px] font-semibold tracking-[1.568px] text-[#4D5950] uppercase">What you already have (offsets)</p>
                <div className="mt-3 grid gap-4 sm:grid-cols-2">
                  {OFFSET_FIELDS.map((f) => (
                    <MoneyField key={f.key} label={f.label} value={offsets[f.key]} onChange={(v) => setOffsets({ ...offsets, [f.key]: v })} />
                  ))}
                </div>
              </Panel>

              <div className="rounded-[20px] bg-[#163824] p-6 text-[#F9F5EA] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[1.68px] text-[#FF2200] uppercase">
                  <Sparkles className="h-4 w-4" /> Recommended coverage
                </p>
                <p className="mt-1 font-display text-3xl font-semibold tracking-[-0.75px]">{formatCurrency(calc.recommended)}</p>
                <p className="mt-1 text-sm text-[#F9F5EA]/70">
                  Range {formatCurrency(calc.low)} – {formatCurrency(calc.high)}
                </p>
                <p className="mt-3 border-t border-white/15 pt-3 text-sm leading-relaxed text-[#F9F5EA]/80">
                  We added {formatCurrency(calc.gross)} of needs and subtracted {formatCurrency(calc.offsets)} you already have. A {suggestTermLength(age)}-year term keeps you covered through your working years.
                </p>
                {!calcApplied && (
                  <button
                    onClick={applyRecommended}
                    className="mt-4 rounded-full bg-[#FF2200] px-4 py-2.5 text-sm font-medium text-[#FCFCFC] transition hover:bg-[#e01e00]"
                  >
                    Use this amount
                  </button>
                )}
              </div>

              {calcApplied && (
                <Panel className="space-y-5">
                  <p className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">Fine-tune your plan</p>
                  <Slider label="Coverage amount" value={formatCurrency(coverage)} min={100000} max={2000000} step={25000} raw={coverage} onChange={setCoverage} minLabel="$100K" maxLabel="$2M" />
                  <div>
                    <Label>Term length</Label>
                    <div className="flex gap-2">
                      {[10, 20, 30].map((t) => (
                        <button
                          key={t}
                          onClick={() => setTermLength(t)}
                          className={`flex-1 rounded-2xl border py-2.5 text-sm font-medium transition ${termLength === t ? 'border-[#FF2200] bg-[rgba(244,102,34,0.1)] text-[#FF2200]' : 'border-[#DCD7CD] bg-[#F9F3E6] text-[#0A140E]'}`}
                        >
                          {t} years
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label>Monthly budget (optional)</Label>
                    <input type="number" value={monthlyBudget} onChange={(e) => setMonthlyBudget(e.target.value)} placeholder="e.g. 40" className={inputCls} />
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-[rgba(236,231,221,0.5)] px-4 py-3">
                    <span className="text-sm text-[#4D5950]">Estimated premium</span>
                    <span className="font-display text-xl font-semibold text-[#FF2200]">{formatCurrency(premium)}/mo</span>
                  </div>
                  {monthlyBudget && Number(monthlyBudget) > 0 && premium > Number(monthlyBudget) && (
                    <p className="text-xs text-lifecor-warning">
                      This is above your {formatCurrency(Number(monthlyBudget))} budget. Try lowering coverage or the term.
                    </p>
                  )}
                </Panel>
              )}
            </div>
          )}

          {/* STEP 2 - Plan */}
          {step === 2 && (
            <div className="space-y-4">
              <Panel>
                <SectionHead title="Your plan" lead="Confirm the plan that fits your family." />
                <div className="mt-4 rounded-[20px] border-[1.6px] border-[#FF2200] bg-[rgba(244,102,34,0.05)] p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">{selectedGoal.product}</p>
                      <p className="text-xs leading-4 text-[#4D5950]">Fast coverage with no medical exam.</p>
                    </div>
                    <Check className="h-5 w-5 text-[#FF2200]" strokeWidth={2.5} />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2 border-t border-[#FF2200]/20 pt-4">
                    <span className="font-display text-3xl font-semibold tracking-[-0.75px] text-[#FF2200]">{formatCurrency(premium)}</span>
                    <span className="text-sm text-[#4D5950]">/month · locked at issue</span>
                  </div>
                </div>
                <div className="mt-4 space-y-4">
                  <Slider label="Coverage amount" value={formatCurrency(coverage)} min={100000} max={2000000} step={25000} raw={coverage} onChange={setCoverage} minLabel="$100K" maxLabel="$2M" />
                  <div>
                    <Label>Term length</Label>
                    <div className="flex gap-2">
                      {[10, 20, 30].map((t) => (
                        <button
                          key={t}
                          onClick={() => setTermLength(t)}
                          className={`flex-1 rounded-2xl border py-2.5 text-sm font-medium transition ${termLength === t ? 'border-[#FF2200] bg-[rgba(244,102,34,0.1)] text-[#FF2200]' : 'border-[#DCD7CD] bg-[#F9F3E6] text-[#0A140E]'}`}
                        >
                          {t} years
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label>Tobacco use</Label>
                    <Toggle value={tobacco} onChange={setTobacco} />
                  </div>
                </div>
              </Panel>
            </div>
          )}

          {/* STEP 3 - Personal info */}
          {step === 3 && (
            <Panel className="space-y-6">
              <Section title="Contact information" lead="Confirm your details for an accurate quote. Information is prefilled from your profile.">
                <Input label="Full name" value={info.name} onChange={(v) => setInfo({ ...info, name: v })} />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Email" type="email" value={info.email} onChange={(v) => setInfo({ ...info, email: v })} />
                  <Input label="Phone" type="tel" value={info.phone} onChange={(v) => setInfo({ ...info, phone: v })} />
                </div>
              </Section>
              <Section title="Identity" lead="Used for underwriting and policy issuance." divider>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Date of birth" type="date" value={info.dob} onChange={(v) => setInfo({ ...info, dob: v })} />
                  <div>
                    <Label>Gender</Label>
                    <div className="flex gap-2">
                      {(['male', 'female'] as const).map((o) => (
                        <button
                          key={o}
                          onClick={() => setInfo({ ...info, gender: o })}
                          className={`flex-1 rounded-2xl border py-2.5 text-sm capitalize transition ${info.gender === o ? 'border-[#FF2200] bg-[rgba(244,102,34,0.1)] font-medium text-[#FF2200]' : 'border-[#DCD7CD] bg-[#F9F3E6] font-normal text-[#0A140E]'}`}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <Input label="Social security number" value={info.ssn} onChange={(v) => setInfo({ ...info, ssn: v })} />
                  <p className="mt-1 text-xs text-[#4D5950]">Mocked for demo. Not stored or transmitted.</p>
                </div>
              </Section>
              <Section title="Mailing address" lead="Must match your state of residence for rating." divider>
                <Input label="Street address" value={info.address} onChange={(v) => setInfo({ ...info, address: v })} />
                <div className="grid gap-4 sm:grid-cols-3">
                  <Input label="City" value={info.city} onChange={(v) => setInfo({ ...info, city: v })} />
                  <Input label="State" value={info.state} onChange={(v) => setInfo({ ...info, state: v })} />
                  <Input label="ZIP" value={info.zip} onChange={(v) => setInfo({ ...info, zip: v })} />
                </div>
              </Section>
            </Panel>
          )}

          {/* STEP 4 - Health (adaptive) */}
          {step === 4 && currentHealth && (
            <Panel className="overflow-hidden p-0">
              <div className="bg-[rgba(236,231,221,0.6)] px-6 py-4">
                <div className="flex items-center justify-between">
                  <p className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">{currentHealth.section}</p>
                  <p className="text-sm font-medium text-[#FF2200]">
                    {hIdx + 1} of {healthQueue.length}
                  </p>
                </div>
                <div className="mt-3 flex gap-1.5">
                  {healthQueue.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 flex-1 rounded-full ${i <= hIdx ? 'bg-[#FF2200]' : 'bg-[#DCD7CD]'}`}
                    />
                  ))}
                </div>
              </div>
              <div className="px-6 py-8">
                <p className="text-[11.2px] font-semibold tracking-[1.568px] text-[#4D5950] uppercase">
                  Question {hIdx + 1}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-[33px] tracking-[-0.6px] text-[#0A140E]">
                  {currentHealth.prompt}
                </h3>
                {currentHealth.help && <p className="mt-2 text-xs text-[#4D5950]">{currentHealth.help}</p>}
                <div className="mt-8">
                  <HealthInput
                    key={currentHealth.id}
                    q={currentHealth}
                    measure={measure}
                    setMeasure={setMeasure}
                    onAnswer={answerHealth}
                  />
                </div>
              </div>
            </Panel>
          )}

          {/* STEP 5 - Beneficiaries & ownership */}
          {step === 5 && (
            <div className="space-y-4">
              <Panel>
                <SectionHead title="Beneficiaries & ownership" lead="Who receives the benefit, and who owns and pays for the policy." />
                <label className="mt-4 flex items-center gap-2 text-sm text-[#0A140E]">
                  <input type="checkbox" checked={useSameBeneficiaries} onChange={(e) => setUseSameBeneficiaries(e.target.checked)} className="accent-[#FF2200]" />
                  Use the same beneficiaries as my current policy
                </label>
                <div className="mt-3 divide-y divide-[rgba(220,215,205,0.7)] rounded-2xl bg-[rgba(236,231,221,0.5)] px-4">
                  {beneficiaries.map((b) => (
                    <div key={b.id} className="flex justify-between py-2.5 text-sm">
                      <span className="text-[#4D5950]">
                        {b.name} · {b.relationship}
                      </span>
                      <span className="font-medium text-[#0A140E]">{b.allocation}%</span>
                    </div>
                  ))}
                </div>
              </Panel>
              <div className="grid gap-4 sm:grid-cols-2">
                <Panel>
                  <Label>Policy owner</Label>
                  <select value={owner} onChange={(e) => setOwner(e.target.value)} className={inputCls}>
                    <option value="self">Myself</option>
                    <option value="other">Someone else</option>
                  </select>
                </Panel>
                <Panel>
                  <Label>Premium payer</Label>
                  <select value={payer} onChange={(e) => setPayer(e.target.value)} className={inputCls}>
                    <option value="self">Myself</option>
                    <option value="other">Someone else</option>
                  </select>
                </Panel>
              </div>
            </div>
          )}

          {/* STEP 6 - Authorizations & e-signature */}
          {step === 6 && (
            <div className="space-y-4">
              <Panel>
                <SectionHead title="Authorizations & signature" lead="Review and accept the disclosures required to issue your policy." />
                <div className="mt-4 divide-y divide-[rgba(220,215,205,0.7)]">
                  {AUTHORIZATIONS.map((a) => (
                    <label key={a.id} className="flex cursor-pointer items-start gap-3 py-3.5">
                      <input type="checkbox" checked={!!auths[a.id]} onChange={(e) => setAuths({ ...auths, [a.id]: e.target.checked })} className="mt-1 accent-[#FF2200]" />
                      <div>
                        <p className="text-sm font-medium text-[#0A140E]">{a.label}</p>
                        <p className="text-xs text-[#4D5950]">{a.description}</p>
                      </div>
                    </label>
                  ))}
                  <button onClick={() => setAuths(Object.fromEntries(AUTHORIZATIONS.map((a) => [a.id, true])))} className="pt-3.5 text-left text-xs font-semibold text-[#FF2200] hover:underline">
                    Accept all
                  </button>
                </div>
              </Panel>
              <Panel>
                <Label>
                  <span className="flex items-center gap-1.5">
                    <PenLine className="h-3.5 w-3.5 text-[#FF2200]" /> Electronic signature
                  </span>
                </Label>
                <input value={signature} onChange={(e) => setSignature(e.target.value)} placeholder="Type your full legal name" className={`${inputCls} font-display text-lg`} />
                <p className="mt-1 text-xs text-[#4D5950]">By typing your name you agree to sign this application electronically.</p>
              </Panel>
            </div>
          )}

          {/* STEP 7 - Payment, review & submit */}
          {step === 7 && (
            <div className="space-y-4">
              <Panel>
                <h3 className="font-display text-lg font-semibold tracking-[-0.45px] text-[#0A140E]">Review your application</h3>
                <dl className="mt-3 space-y-0 text-sm">
                  <ReviewRow label="Goal" value={selectedGoal.label} onEdit={() => setStep(0)} />
                  <ReviewRow label="Coverage" value={formatCurrency(coverage)} onEdit={() => setStep(1)} />
                  <ReviewRow label="Term" value={`${termLength} years`} onEdit={() => setStep(2)} />
                  <ReviewRow label="Applicant" value={info.name} onEdit={() => setStep(3)} />
                  <ReviewRow label="Tobacco" value={tobacco ? 'Yes' : 'No'} onEdit={() => setStep(2)} />
                  <ReviewRow label="Owner / Payer" value={`${owner === 'self' ? 'Myself' : 'Someone else'} / ${payer === 'self' ? 'Myself' : 'Someone else'}`} onEdit={() => setStep(5)} />
                  <div className="flex justify-between py-3">
                    <dt className="text-[#4D5950]">Monthly premium</dt>
                    <dd className="font-display font-medium text-[#FF2200]">{formatCurrency(premium)} (locked)</dd>
                  </div>
                </dl>
              </Panel>

              <Panel className="space-y-4">
                <h3 className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">Payment</h3>
                <div className="flex items-center gap-3 rounded-2xl bg-[rgba(236,231,221,0.5)] p-3">
                  <span className="rounded-[10px] bg-[#163824] px-2.5 py-1.5 text-xs font-bold text-[#F9F5EA]">VISA</span>
                  <div>
                    <p className="text-sm font-medium text-[#0A140E]">•••• {paymentMethod.last4}</p>
                    <p className="text-xs text-[#4D5950]">Expires 08/28 · {info.name}</p>
                  </div>
                </div>
                <div>
                  <Label>Billing frequency</Label>
                  <div className="flex gap-2">
                    {(['Monthly', 'Quarterly', 'Annually'] as const).map((f) => (
                      <button
                        key={f}
                        onClick={() => setBillingFrequency(f)}
                        className={`flex-1 rounded-2xl border py-2 text-sm font-medium transition ${billingFrequency === f ? 'border-[#FF2200] bg-[rgba(244,102,34,0.1)] text-[#FF2200]' : 'border-[#DCD7CD] bg-[#F9F3E6] text-[#0A140E]'}`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-[#4D5950]">Enable autopay</span>
                  <input type="checkbox" checked={autopay} onChange={(e) => setAutopay(e.target.checked)} className="h-4 w-4 accent-[#FF2200]" />
                </label>
              </Panel>

              <label className="flex items-start gap-3 rounded-[20px] border border-[rgba(220,215,205,0.7)] bg-[#FDFCF8] p-4 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]">
                <input type="checkbox" checked={paymentAuthorized} onChange={(e) => setPaymentAuthorized(e.target.checked)} className="mt-0.5 accent-[#FF2200]" />
                <span className="text-sm text-[#4D5950]">
                  I authorize Lifecor to charge {formatCurrency(premium)} today and on the {billingFrequency.toLowerCase()} schedule going forward.
                </span>
              </label>
            </div>
          )}

          {/* Nav */}
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            <GreenButton className="w-full justify-center sm:w-auto" onClick={goBack}>
              <ArrowLeft className="h-4 w-4" /> {step === 0 ? 'Save & Exit' : 'Back'}
            </GreenButton>
            {step !== 4 && (
              <OrangeButton className="w-full justify-center sm:w-auto" loading={submitting} onClick={goNext}>
                {step === 7 ? 'Submit application' : step === 1 && !calcApplied ? 'Use recommended' : 'Continue'}{' '}
                <ArrowRight className="h-4 w-4" />
              </OrangeButton>
            )}
          </div>
        </div>

        {/* Right - quote summary */}
        <div className="order-1 lg:sticky lg:top-4 lg:order-2">
          <div className="space-y-4">
            <div className="rounded-[20px] border border-[rgba(220,215,205,0.7)] bg-[#FDFCF8] p-5 text-center shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] sm:p-6">
              <p className="text-[11.2px] font-semibold tracking-[1.792px] text-[#4D5950] uppercase">Your monthly premium</p>
              <p className="mt-2 font-display text-[2.5rem] font-semibold leading-none tracking-[-1.2px] text-[#FF2200] sm:text-5xl">
                {formatCurrency(premium)}
              </p>
              <p className="mt-1 text-xs leading-4 text-[#4D5950]">Locked at issue · Never increases</p>
            </div>
            <div className="rounded-[20px] border border-[rgba(220,215,205,0.7)] bg-[#FDFCF8] p-6 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]">
              <p className="flex items-center gap-2 text-xs font-medium text-[#163824]">
                <Shield className="h-3.5 w-3.5" /> Your information is secure
              </p>
              <h3 className="mt-4 font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">Quote details</h3>
              <p className="mt-0 text-xs leading-4 text-[#4D5950]">
                {formatCurrency(coverage)} · {termLength}-year {selectedGoal.product}
              </p>
              <div className="mt-4 text-sm">
                <SummaryRow label="Age" value={String(age)} />
                <SummaryRow label="State" value={info.state} />
                <SummaryRow label="Coverage" value={formatCurrency(coverage)} />
                <SummaryRow label="Product" value={selectedGoal.product} />
                <SummaryRow label="Gender" value={info.gender.charAt(0).toUpperCase() + info.gender.slice(1)} />
                <SummaryRow label="Tobacco" value={tobacco ? 'Yes' : 'No'} />
                <SummaryRow label="Issue Type" value="Simplified" last />
              </div>
              <div className="mt-5 rounded-2xl bg-[rgba(236,231,221,0.5)] px-3 py-2.5 text-xs leading-4 text-[#4D5950]">
                This quote is an estimate based on the information provided and is not a guarantee of coverage. Rate locked at issue.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Sub-components ──
const inputCls =
  'w-full rounded-2xl border border-[#DCD7CD] bg-[#F9F3E6] px-3 py-2.5 text-base leading-5 text-[#0A140E] focus:border-[#FF2200] focus:outline-none focus:ring-2 focus:ring-[#FF2200]/20 md:text-sm'

function Header() {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">Add coverage</p>
      <h1 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#0A140E] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
        Add Coverage
      </h1>
      <p className="mt-2 max-w-xl text-base leading-6 text-[#4D5950]">Simple protection. Fast decisioning.</p>
    </div>
  )
}

function Panel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-[20px] border border-[rgba(220,215,205,0.7)] bg-[#FDFCF8] p-7 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] ${className}`}
    >
      {children}
    </div>
  )
}

function SectionHead({ title, lead }: { title: string; lead: string }) {
  return (
    <div>
      <h2 className="font-display text-lg font-semibold tracking-[-0.45px] text-[#0A140E]">{title}</h2>
      <p className="mt-1 text-sm leading-5 text-[#4D5950]">{lead}</p>
    </div>
  )
}

function Section({ title, lead, children, divider }: { title: string; lead: string; children: React.ReactNode; divider?: boolean }) {
  return (
    <section className={divider ? 'space-y-4 border-t border-[rgba(220,215,205,0.7)] pt-6' : 'space-y-4'}>
      <div>
        <h3 className="font-display text-base font-semibold tracking-[-0.4px] text-[#0A140E]">{title}</h3>
        <p className="mt-1 text-sm leading-5 text-[#4D5950]">{lead}</p>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-1.5 block text-[11.2px] font-semibold tracking-[1.344px] text-[#4D5950] uppercase">
      {children}
    </label>
  )
}

function Input({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <Label>{label}</Label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className={inputCls} />
    </div>
  )
}

function MoneyField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <Label>{label}</Label>
      <div className="relative">
        <span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm text-[#4D5950]">$</span>
        <input
          type="number"
          min={0}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`${inputCls} pl-7`}
        />
      </div>
    </div>
  )
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  raw,
  onChange,
  minLabel,
  maxLabel,
}: {
  label: string
  value: string
  min: number
  max: number
  step: number
  raw: number
  onChange: (v: number) => void
  minLabel?: string
  maxLabel?: string
}) {
  const pct = ((raw - min) / (max - min)) * 100
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <label className="text-sm font-semibold text-[#0A140E]">{label}</label>
        <span className="font-display text-xl font-semibold leading-7 text-[#FF2200]">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={raw}
        onChange={(e) => onChange(Number(e.target.value))}
        className="lifecor-range"
        style={{
          background: `linear-gradient(to right, #FF2200 0%, #FF2200 ${pct}%, #0A140E ${pct}%, #0A140E 100%)`,
        }}
      />
      {(minLabel || maxLabel) && (
        <div className="mt-1 flex justify-between text-xs leading-4 text-[#4D5950]">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}
    </div>
  )
}

function HealthInput({
  q,
  measure,
  setMeasure,
  onAnswer,
}: {
  q: HealthQuestion
  measure: { feet: string; inches: string; weight: string }
  setMeasure: (m: { feet: string; inches: string; weight: string }) => void
  onAnswer: (v: string | boolean) => void
}) {
  const [text, setText] = useState('')

  if (q.kind === 'yesno') {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        <HealthChoice onClick={() => onAnswer(false)} title="No" sub="This does not apply to me" />
        <HealthChoice onClick={() => onAnswer(true)} title="Yes" sub="This applies to me" />
      </div>
    )
  }
  if (q.kind === 'choice') {
    return (
      <div className="grid gap-3">
        {q.options!.map((o) => (
          <button
            key={o}
            onClick={() => onAnswer(o)}
            className="rounded-[20px] border border-[#DCD7CD] bg-[#F9F3E6] px-5 py-5 text-left font-display text-lg font-semibold tracking-[-0.45px] text-[#0A140E] transition hover:border-[#FF2200]"
          >
            {o}
          </button>
        ))}
      </div>
    )
  }
  if (q.kind === 'measure') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div>
            <Label>Feet</Label>
            <input type="number" value={measure.feet} onChange={(e) => setMeasure({ ...measure, feet: e.target.value })} className={inputCls} />
          </div>
          <div>
            <Label>Inches</Label>
            <input
              type="number"
              value={measure.inches}
              onChange={(e) => setMeasure({ ...measure, inches: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <Label>Weight (lb)</Label>
            <input
              type="number"
              value={measure.weight}
              onChange={(e) => setMeasure({ ...measure, weight: e.target.value })}
              className={inputCls}
            />
          </div>
        </div>
        <OrangeButton className="w-full justify-center" onClick={() => onAnswer(`${measure.feet}'${measure.inches}" · ${measure.weight} lb`)}>
          Continue <ArrowRight className="h-4 w-4" />
        </OrangeButton>
      </div>
    )
  }
  return (
    <div className="space-y-4">
      <input
        type={q.kind === 'number' ? 'number' : 'text'}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={q.placeholder}
        className={inputCls}
        autoFocus
      />
      <OrangeButton className="w-full justify-center" onClick={() => onAnswer(text)}>
        Continue <ArrowRight className="h-4 w-4" />
      </OrangeButton>
    </div>
  )
}

function HealthChoice({ onClick, title, sub }: { onClick: () => void; title: string; sub: string; warn?: boolean }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-start rounded-[20px] border border-[#DCD7CD] bg-[#F9F3E6] p-5 text-left transition hover:border-[#FF2200]"
    >
      <span className="flex items-center gap-2">
        <span className="flex h-5 w-5 items-center justify-center rounded-full border-[1.67px] border-[#4D5950]" />
        <span className="font-display text-lg font-semibold capitalize tracking-[-0.45px] text-[#0A140E]">{title}</span>
      </span>
      <span className="mt-1 text-xs leading-4 text-[#4D5950]">{sub}</span>
    </button>
  )
}

function SummaryRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <div
      className={`flex items-center justify-between py-2.5 text-sm ${last ? '' : 'border-b border-[rgba(220,215,205,0.7)]'}`}
    >
      <span className="text-[#4D5950]">{label}</span>
      <span className="font-medium text-[#0A140E]">{value}</span>
    </div>
  )
}

function ReviewRow({ label, value, onEdit }: { label: string; value: string; onEdit?: () => void }) {
  return (
    <div className="flex items-center justify-between border-b border-[rgba(220,215,205,0.7)] py-3 last:border-0">
      <dt className="text-sm text-[#4D5950]">{label}</dt>
      <dd className="flex items-center gap-3">
        <span className="text-sm font-medium text-[#0A140E]">{value}</span>
        {onEdit && (
          <button onClick={onEdit} className="text-xs font-semibold text-[#FF2200] hover:underline">
            Edit
          </button>
        )}
      </dd>
    </div>
  )
}

function SummaryTile({ label, value, accent, dark }: { label: string; value: string; accent?: boolean; dark?: boolean }) {
  return (
    <div>
      <p className={`text-[10px] font-semibold tracking-[0.08em] uppercase ${dark ? 'text-[#4D5950]' : 'text-white/45'}`}>{label}</p>
      <p className={`mt-0.5 font-display font-semibold ${accent ? 'text-[#FF2200]' : dark ? 'text-[#0A140E]' : 'text-white'}`}>
        {value}
      </p>
    </div>
  )
}

function OrangeButton({
  children,
  onClick,
  className = '',
  loading,
}: {
  children: React.ReactNode
  onClick: () => void
  className?: string
  loading?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`inline-flex items-center gap-1.5 rounded-full bg-[#FF2200] px-6 py-2.5 text-sm font-medium text-[#FCFCFC] shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] transition hover:bg-[#e01e00] disabled:opacity-60 ${className}`}
    >
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
      {children}
    </button>
  )
}

function GreenButton({
  children,
  onClick,
  className = '',
}: {
  children: React.ReactNode
  onClick: () => void
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full bg-[#163824] px-5 py-2.5 text-sm font-medium text-[#F9F5EA] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] transition hover:bg-[#1a4530] ${className}`}
    >
      {children}
    </button>
  )
}
