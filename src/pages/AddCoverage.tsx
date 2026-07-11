import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle,
  Clock,
  Download,
  FileText,
  MessageCircle,
  Shield,
  XCircle,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FormSection } from '@/components/ui/FormSection'
import { PageHeader } from '@/components/ui/PageHeader'
import { Stepper } from '@/components/ui/Stepper'
import { Toggle } from '@/components/ui/Toggle'
import { UnderwritingProgress } from '@/components/ui/UnderwritingProgress'
import { useApp } from '@/context/AppContext'
import {
  calculateCoverageFromPremium,
  calculatePremium,
  evaluateUnderwriting,
  formatCurrency,
  formatDate,
  HEALTH_QUESTIONS,
} from '@/data/mock'
import type { Policy } from '@/types'

const STEPS = ['Quote Inputs', 'Personal Info', 'Health', 'Review']

export function AddCoveragePage() {
  const { user, policies, beneficiaries, paymentMethod, addPolicy, addToast } = useApp()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [processing, setProcessing] = useState(false)
  const [subStep, setSubStep] = useState<'form' | 'processing' | 'decision' | 'payment' | 'done'>('form')

  const [quoteAge, setQuoteAge] = useState(user.age)
  const [quoteState, setQuoteState] = useState(user.state)
  const [personalInfo, setPersonalInfo] = useState({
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
  const [coverage, setCoverage] = useState(500000)
  const [termLength, setTermLength] = useState(20)
  const [tobacco, setTobacco] = useState(user.tobacco)
  const [preferredPayment, setPreferredPayment] = useState(
    calculatePremium(500000, user.age, user.tobacco),
  )
  const [healthAnswers, setHealthAnswers] = useState<boolean[]>(
    HEALTH_QUESTIONS.map(() => false),
  )
  const [healthIndex, setHealthIndex] = useState(0)
  const [useSameBeneficiaries, setUseSameBeneficiaries] = useState(true)
  const [issuedPolicyNumber, setIssuedPolicyNumber] = useState('')
  const [issuedEffectiveDate, setIssuedEffectiveDate] = useState('')

  const activeCoverage = policies
    .filter((p) => p.status === 'Active')
    .reduce((sum, p) => sum + p.faceAmount, 0)

  const premium = calculatePremium(coverage, quoteAge, tobacco)
  const minPayment = calculatePremium(100000, quoteAge, tobacco)
  const maxPayment = calculatePremium(1000000, quoteAge, tobacco)

  const decision = useMemo(() => evaluateUnderwriting(healthAnswers), [healthAnswers])
  const finalPremium = Math.round(premium * decision.premiumMultiplier * 100) / 100
  const canProceedToPayment =
    decision.outcome === 'approved' || decision.outcome === 'modified'

  const handleCoverageChange = (value: number) => {
    setCoverage(value)
    setPreferredPayment(calculatePremium(value, quoteAge, tobacco))
  }

  const handlePreferredPaymentChange = (value: number) => {
    setPreferredPayment(value)
    setCoverage(calculateCoverageFromPremium(value, quoteAge, tobacco))
  }

  const handleQuoteAgeChange = (age: number) => {
    setQuoteAge(age)
    const nextPremium = calculatePremium(coverage, age, tobacco)
    setPreferredPayment(nextPremium)
  }

  const handleTobaccoChange = (value: boolean) => {
    setTobacco(value)
    const nextPremium = calculatePremium(coverage, quoteAge, value)
    setPreferredPayment(nextPremium)
  }

  const handleHealthAnswer = (answer: boolean) => {
    const next = [...healthAnswers]
    next[healthIndex] = answer
    setHealthAnswers(next)
    if (healthIndex < HEALTH_QUESTIONS.length - 1) {
      setHealthIndex(healthIndex + 1)
    } else {
      setStep(3)
    }
  }

  const runProcessing = () => {
    setSubStep('processing')
  }

  const handleProcessingComplete = () => {
    setSubStep('decision')
  }

  const handleConfirm = async () => {
    setSubStep('payment')
  }

  const handlePayment = async () => {
    setProcessing(true)
    await new Promise((r) => setTimeout(r, 1500))
    const policyNumber = `POL-${1000 + Math.floor(Math.random() * 9000)}`
    const newPolicy: Policy = {
      policyNumber,
      product: 'Simplified Issue Life',
      faceAmount: coverage,
      monthlyPremium: finalPremium,
      termLength,
      issueDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      issueType: decision.issueType,
      paymentMode: 'Monthly',
      benefits: decision.benefits,
    }
    addPolicy(newPolicy)
    setIssuedPolicyNumber(policyNumber)
    setIssuedEffectiveDate(newPolicy.issueDate)
    setProcessing(false)
    setSubStep('done')
    addToast('success', 'Coverage added successfully!')
  }

  if (subStep === 'done') {
    return (
      <div className="mx-auto w-full max-w-2xl animate-fade-in space-y-6 py-4">
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
            <CheckCircle className="h-9 w-9 text-lifecor-success" />
          </div>
          <h1 className="page-title">You're covered!</h1>
          <p className="page-lead mx-auto">
            Your new policy is active. Review your summary below or go straight to your dashboard.
          </p>
        </div>

        <Card className="overflow-hidden p-0">
          <div className="grid gap-px bg-gray-100 sm:grid-cols-2">
            <div className="bg-white p-6">
              <p className="metric-label">Coverage amount</p>
              <p className="metric-value-lg mt-1">{formatCurrency(coverage)}</p>
              <p className="form-hint mt-1">{termLength}-year Simplified Issue Life</p>
            </div>
            <div className="bg-white p-6">
              <p className="metric-label">Monthly premium</p>
              <p className="metric-value-lg metric-value-accent mt-1">{formatCurrency(finalPremium)}</p>
              <p className="form-hint mt-1">
                Locked at issue{decision.benefits === 'Graded Benefit' ? ' · Graded benefit' : ''}
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 p-6">
            <h2 className="form-section-title">Policy summary</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-lg bg-lifecor-cream/40 px-4 py-3">
                <dt className="metric-label">Policy number</dt>
                <dd className="mt-1 font-semibold text-gray-900">{issuedPolicyNumber}</dd>
              </div>
              <div className="rounded-lg bg-lifecor-cream/40 px-4 py-3">
                <dt className="metric-label">Effective date</dt>
                <dd className="mt-1 font-semibold text-gray-900">
                  {issuedEffectiveDate ? formatDate(issuedEffectiveDate) : formatDate(new Date().toISOString().split('T')[0])}
                </dd>
              </div>
              <div className="rounded-lg bg-lifecor-cream/40 px-4 py-3">
                <dt className="metric-label">Next payment</dt>
                <dd className="mt-1 font-semibold text-gray-900">
                  {formatCurrency(finalPremium)} on {formatDate(paymentMethod.nextPaymentDate)}
                </dd>
                <dd className="form-hint mt-0.5">
                  {paymentMethod.brand} ••{paymentMethod.last4}
                  {paymentMethod.autopay ? ' · Autopay on' : ''}
                </dd>
              </div>
              <div className="rounded-lg bg-lifecor-cream/40 px-4 py-3">
                <dt className="metric-label">Coverage amount</dt>
                <dd className="mt-1 font-semibold text-gray-900">{formatCurrency(coverage)}</dd>
              </div>
            </dl>
          </div>
        </Card>

        <div className="grid gap-3 sm:grid-cols-2">
          <Button variant="secondary" className="w-full" onClick={() => navigate('/coverage')}>
            <Shield className="h-4 w-4" />
            View policy
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => addToast('info', 'Downloading policy contract...')}
          >
            <Download className="h-4 w-4" />
            Download policy
          </Button>
        </div>

        <Card className="bg-lifecor-cream/50 p-6">
          <h2 className="form-section-title">What happens next</h2>
          <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-gray-600">
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-success" />
              Your policy documents will be available in My Coverage within 24 hours.
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-success" />
              First payment of {formatCurrency(finalPremium)} will process on your card ending in 4242.
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-success" />
              Existing beneficiaries carry over unless you update them.
            </li>
          </ul>
        </Card>

        <Button className="w-full" onClick={() => navigate('/')}>
          Go to dashboard
        </Button>
      </div>
    )
  }

  if (subStep === 'processing') {
    return (
      <UnderwritingProgress
        onComplete={handleProcessingComplete}
        applicantName={personalInfo.name}
      />
    )
  }

  if (subStep === 'decision' || subStep === 'payment') {
    if (subStep === 'payment') {
      return (
        <div className="mx-auto w-full max-w-3xl animate-fade-in space-y-6">
          <PageHeader
            title="Payment setup"
            description="Review your billing details and activate your new coverage."
          />

          <div className="grid gap-6 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-3">
              <Card className="p-6">
                <h2 className="text-sm font-semibold text-gray-900">Payment method on file</h2>
                <div className="mt-4 flex items-center gap-4 rounded-lg border border-gray-100 bg-gray-50/50 p-4">
                  <div className="rounded-lg bg-white p-2 shadow-sm">
                    <Shield className="h-5 w-5 text-lifecor-navy" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Visa ending in 4242</p>
                    <p className="text-sm text-gray-500">Expires 08/28 · John Doe</p>
                  </div>
                </div>
                <p className="mt-4 text-xs text-gray-500">
                  Your card will be charged today for the first monthly premium. Future payments
                  follow your existing autopay schedule.
                </p>
              </Card>

              <Card className="p-6">
                <h2 className="text-sm font-semibold text-gray-900">Billing agreement</h2>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-success" />
                    Monthly premium of {formatCurrency(finalPremium)} is locked at issue and will not
                    increase.
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-success" />
                    Autopay can be managed anytime from the Payments page.
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-success" />
                    30-day free look period applies from your issue date.
                  </li>
                </ul>
              </Card>
            </div>

            <Card className="h-fit border-lifecor-navy/10 p-6 lg:col-span-2">
              <h2 className="text-sm font-semibold text-gray-900">Order summary</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-50 pb-3">
                  <dt className="text-gray-500">Coverage</dt>
                  <dd className="font-medium">{formatCurrency(coverage)}</dd>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-3">
                  <dt className="text-gray-500">Term</dt>
                  <dd>{termLength} years</dd>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-3">
                  <dt className="text-gray-500">Issue type</dt>
                  <dd>{decision.issueType}</dd>
                </div>
                <div className="flex justify-between pt-1">
                  <dt className="text-gray-500">Due today</dt>
                  <dd className="font-serif text-xl font-bold text-lifecor-orange">
                    {formatCurrency(finalPremium)}
                  </dd>
                </div>
              </dl>
              <Button loading={processing} className="mt-6 w-full" onClick={handlePayment}>
                Confirm & activate coverage
              </Button>
            </Card>
          </div>
        </div>
      )
    }

    const headlineColor =
      decision.outcome === 'referred'
        ? 'text-lifecor-warning'
        : decision.outcome === 'declined'
          ? 'text-red-600'
          : 'text-lifecor-success'

    return (
      <div className="animate-fade-in space-y-6">
        <PageHeader
          title="Underwriting Decision"
          description="Your application has been evaluated using verified data and risk rules."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <h3 className="mb-4 text-sm font-semibold text-gray-900">Automated Underwriting Results</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {decision.checks.map((check) => (
                  <div
                    key={check.name}
                    className="rounded-lg border border-gray-100 p-3 text-center"
                  >
                    {check.status === 'passed' ? (
                      <CheckCircle className="mx-auto h-5 w-5 text-lifecor-success" />
                    ) : check.status === 'flagged' ? (
                      <XCircle className="mx-auto h-5 w-5 text-red-600" />
                    ) : (
                      <Clock className="mx-auto h-5 w-5 text-lifecor-warning" />
                    )}
                    <p className="mt-2 text-xs font-medium text-gray-900">{check.name}</p>
                    <p
                      className={`text-xs capitalize ${
                        check.status === 'passed'
                          ? 'text-lifecor-success'
                          : check.status === 'flagged'
                            ? 'text-red-600'
                            : 'text-lifecor-warning'
                      }`}
                    >
                      {check.status === 'passed'
                        ? 'Passed'
                        : check.status === 'flagged'
                          ? 'Flagged'
                          : 'Review'}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-1 text-xs text-gray-400">
                <Clock className="h-3 w-3" /> Decision generated in under 60 seconds
              </p>
              {decision.flaggedReason && (
                <div className="mt-4 flex items-start gap-2 rounded-lg bg-lifecor-cream/60 px-4 py-3">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-warning" />
                  <p className="text-xs leading-relaxed text-gray-600">
                    Flagged by health questionnaire: “{decision.flaggedReason}”
                  </p>
                </div>
              )}
            </Card>
          </div>

          <Card className="border-lifecor-navy/20">
            <h3 className={`font-serif text-xl font-semibold ${headlineColor}`}>
              {decision.headline}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">{decision.summary}</p>
            <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Coverage</span>
                <span className="font-medium">{formatCurrency(coverage)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Premium</span>
                <span className="font-semibold text-lifecor-orange">
                  {decision.premiumMultiplier !== 1 && (
                    <span className="mr-1 font-normal text-gray-400 line-through">
                      {formatCurrency(premium)}
                    </span>
                  )}
                  {formatCurrency(finalPremium)}/mo
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Issue type</span>
                <span>{decision.issueType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Benefits</span>
                <span>{decision.benefits}</span>
              </div>
            </div>

            {canProceedToPayment ? (
              <Button className="mt-6 w-full" variant="secondary" onClick={handleConfirm}>
                Continue to Payment
              </Button>
            ) : decision.outcome === 'referred' ? (
              <div className="mt-6 space-y-2">
                <Button className="w-full" variant="secondary" onClick={() => navigate('/')}>
                  Back to dashboard
                </Button>
                <Button className="w-full" variant="outline" onClick={() => navigate('/jessica')}>
                  <MessageCircle className="h-4 w-4" />
                  Questions? Ask Jessica
                </Button>
              </div>
            ) : (
              <div className="mt-6 space-y-2">
                {decision.alternative && (
                  <Button
                    className="w-full"
                    variant="secondary"
                    onClick={() => {
                      addToast('info', `A Lifecor rep will follow up about ${decision.alternative} coverage`)
                      navigate('/')
                    }}
                  >
                    Explore {decision.alternative}
                  </Button>
                )}
                <Button className="w-full" variant="outline" onClick={() => navigate('/')}>
                  Back to dashboard
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Add Coverage"
        description="Simple protection. Fast decisioning."
        className="mb-4"
      />

      <Stepper steps={STEPS} currentStep={step} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {step === 0 && (
            <Card className="p-6 md:p-8">
              <FormSection
                first
                title="About you"
                description="Adjust your details to see a live premium estimate. Your rate locks at issue."
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="form-label">Age</label>
                    <input
                      type="number"
                      min={18}
                      max={75}
                      value={quoteAge}
                      onChange={(e) => handleQuoteAgeChange(Number(e.target.value))}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">State</label>
                    <input
                      value={quoteState}
                      onChange={(e) => setQuoteState(e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>
              </FormSection>

              <FormSection title="Product selection" description="Simplified issue term life for this application.">
                <div>
                  <label className="form-label">Product type</label>
                  <div className="rounded-lg border-2 border-lifecor-orange bg-orange-50/50 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-900">Simplified Issue Life</p>
                        <p className="form-section-lead">Fast coverage with no medical exam.</p>
                      </div>
                      <Check className="h-5 w-5 text-lifecor-orange" />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="form-label">Tobacco use</label>
                  <Toggle value={tobacco} onChange={handleTobaccoChange} />
                </div>
              </FormSection>

              <FormSection title="Coverage options" description="Set your face amount, budget, and term length.">
                <div>
                  <label className="form-label flex justify-between">
                    <span>Coverage amount</span>
                    <span className="metric-value metric-value-accent text-base">{formatCurrency(coverage)}</span>
                  </label>
                  <input
                    type="range"
                    min={100000}
                    max={1000000}
                    step={50000}
                    value={coverage}
                    onChange={(e) => handleCoverageChange(Number(e.target.value))}
                    className="w-full accent-lifecor-orange"
                  />
                  <div className="mt-1 flex justify-between text-xs text-gray-400">
                    <span>$100K</span>
                    <span>$1M</span>
                  </div>
                </div>
                <div>
                  <label className="form-label flex justify-between">
                    <span>Preferred monthly payment</span>
                    <span className="metric-value metric-value-accent text-base">
                      {formatCurrency(preferredPayment)}/mo
                    </span>
                  </label>
                  <input
                    type="range"
                    min={minPayment}
                    max={maxPayment}
                    step={0.01}
                    value={preferredPayment}
                    onChange={(e) => handlePreferredPaymentChange(Number(e.target.value))}
                    className="w-full accent-lifecor-orange"
                  />
                  <div className="mt-1 flex justify-between text-xs text-gray-400">
                    <span>{formatCurrency(minPayment)}</span>
                    <span>{formatCurrency(maxPayment)}</span>
                  </div>
                  <p className="form-hint">
                    Adjust your budget or coverage. Both stay in sync with your locked rate.
                  </p>
                </div>
                <div>
                  <label className="form-label flex justify-between">
                    <span>Term length</span>
                    <span className="font-semibold text-gray-900">{termLength} years</span>
                  </label>
                  <input
                    type="range"
                    min={10}
                    max={30}
                    step={10}
                    value={termLength}
                    onChange={(e) => setTermLength(Number(e.target.value))}
                    className="w-full accent-lifecor-orange"
                  />
                </div>
                <div className="rounded-lg bg-lifecor-cream/50 px-4 py-3">
                  <p className="text-sm leading-relaxed text-gray-600">
                    Current coverage: {formatCurrency(activeCoverage)} · Adding{' '}
                    {formatCurrency(coverage)} more
                  </p>
                </div>
              </FormSection>
            </Card>
          )}

          {step === 1 && (
            <Card className="p-6 md:p-8">
              <FormSection
                first
                title="Contact information"
                description="Confirm your details for an accurate quote. Information is prefilled from your profile."
              >
                <div>
                  <label className="form-label">Full name</label>
                  <input
                    value={personalInfo.name}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, name: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      value={personalInfo.email}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      value={personalInfo.phone}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>
              </FormSection>

              <FormSection title="Identity" description="Used for underwriting and policy issuance.">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="form-label">Date of birth</label>
                    <input
                      type="date"
                      value={personalInfo.dob}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, dob: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Gender</label>
                    <div className="flex gap-2">
                      {(['male', 'female'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setPersonalInfo({ ...personalInfo, gender: option })}
                          className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium capitalize transition ${
                            personalInfo.gender === option
                              ? 'border-lifecor-orange bg-orange-50 text-lifecor-orange'
                              : 'border-gray-200 text-gray-600 hover:border-gray-300'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="form-label">Social Security number</label>
                  <input
                    value={personalInfo.ssn}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, ssn: e.target.value })}
                    placeholder="XXX-XX-XXXX"
                    className="form-input"
                  />
                  <p className="form-hint">Mocked for demo. Not stored or transmitted.</p>
                </div>
              </FormSection>

              <FormSection title="Mailing address" description="Must match your state of residence for rating.">
                <div>
                  <label className="form-label">Street address</label>
                  <input
                    value={personalInfo.address}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, address: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="form-label">City</label>
                    <input
                      value={personalInfo.city}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, city: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">State</label>
                    <input
                      value={personalInfo.state}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, state: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">ZIP</label>
                    <input
                      value={personalInfo.zip}
                      onChange={(e) => setPersonalInfo({ ...personalInfo, zip: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>
              </FormSection>
            </Card>
          )}

          {step === 2 && (
            <Card className="overflow-hidden p-0">
              <div className="border-b border-gray-100 bg-lifecor-cream/50 px-6 py-5 md:px-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm font-medium text-gray-700">Health questionnaire</p>
                  <p className="text-sm font-semibold text-lifecor-orange">
                    {healthIndex + 1} of {HEALTH_QUESTIONS.length}
                  </p>
                </div>
                <div className="mt-4 flex gap-1.5">
                  {HEALTH_QUESTIONS.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                        index < healthIndex
                          ? 'bg-lifecor-success'
                          : index === healthIndex
                            ? 'bg-lifecor-orange'
                            : 'bg-gray-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="form-hint mt-3">
                  {healthIndex === 0
                    ? 'A few quick questions — most applicants finish in under two minutes.'
                    : `${HEALTH_QUESTIONS.length - healthIndex - 1} question${
                        HEALTH_QUESTIONS.length - healthIndex - 1 === 1 ? '' : 's'
                      } remaining`}
                </p>
              </div>

              <div className="px-6 py-8 md:px-10 md:py-12">
                <p className="metric-label">Question {healthIndex + 1}</p>
                <h3 className="mt-3 font-serif text-xl leading-snug font-semibold text-gray-900 md:text-2xl">
                  {HEALTH_QUESTIONS[healthIndex]}
                </h3>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleHealthAnswer(false)}
                    className="group rounded-xl border-2 border-gray-200 bg-white px-5 py-5 text-left transition hover:border-lifecor-navy/30 hover:bg-gray-50"
                  >
                    <span className="block text-lg font-semibold text-gray-900">No</span>
                    <span className="form-hint mt-1 group-hover:text-gray-600">
                      This does not apply to me
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleHealthAnswer(true)}
                    className="group rounded-xl border-2 border-lifecor-orange/30 bg-orange-50/40 px-5 py-5 text-left transition hover:border-lifecor-orange hover:bg-orange-50"
                  >
                    <span className="block text-lg font-semibold text-gray-900">Yes</span>
                    <span className="form-hint mt-1 group-hover:text-gray-600">
                      This applies to me
                    </span>
                  </button>
                </div>
              </div>
            </Card>
          )}

          {step === 3 && (
            <Card className="space-y-4">
              <h3 className="font-semibold text-gray-900">Review your application</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between border-b border-gray-50 py-2">
                  <span className="text-gray-500">Applicant</span>
                  <span>{personalInfo.name}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 py-2">
                  <span className="text-gray-500">Age</span>
                  <span>{quoteAge}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 py-2">
                  <span className="text-gray-500">Gender</span>
                  <span className="capitalize">{personalInfo.gender}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 py-2">
                  <span className="text-gray-500">State</span>
                  <span>{quoteState}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 py-2">
                  <span className="text-gray-500">Tobacco</span>
                  <span>{tobacco ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 py-2">
                  <span className="text-gray-500">Coverage</span>
                  <span>{formatCurrency(coverage)}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 py-2">
                  <span className="text-gray-500">Term</span>
                  <span>{termLength} years</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 py-2">
                  <span className="text-gray-500">Monthly premium</span>
                  <span className="font-semibold text-lifecor-orange">
                    {formatCurrency(premium)} (locked)
                  </span>
                </div>
              </div>
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-900">Beneficiaries</h4>
                <label className="mt-3 flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={useSameBeneficiaries}
                    onChange={(e) => setUseSameBeneficiaries(e.target.checked)}
                    className="accent-lifecor-orange"
                  />
                  Use same beneficiaries as current policy
                </label>
                {useSameBeneficiaries && (
                  <div className="mt-2 rounded-lg bg-gray-50 p-3 text-sm">
                    {beneficiaries.map((b) => (
                      <p key={b.id}>
                        {b.name} ({b.relationship}), {b.allocation}%
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          )}

          <div className="mt-6 flex justify-between">
            <Button
              variant="secondary"
              onClick={() => (step > 0 ? setStep(step - 1) : navigate('/'))}
            >
              <ArrowLeft className="h-4 w-4" />
              {step === 0 ? 'Save & Exit' : 'Back'}
            </Button>
            <Button
              onClick={() => {
                if (step < 3) setStep(step + 1)
                else runProcessing()
              }}
            >
              {step === 3 ? 'Submit application' : 'Continue'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Quote summary panel */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6 overflow-hidden border-lifecor-navy/10 p-0">
            <div className="border-b border-gray-100 bg-lifecor-cream/60 px-6 py-6 text-center">
              <p className="metric-label">Your monthly premium</p>
              <p className="mt-2 font-serif text-3xl font-bold text-lifecor-orange md:text-4xl">
                {formatCurrency(premium)}
              </p>
              <p className="form-hint mt-2">Locked at issue · Never increases</p>
            </div>

            <div className="px-6 py-5">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <Shield className="h-3.5 w-3.5" />
                Your information is secure
              </div>
              <h3 className="form-section-title mt-4">Quote details</h3>
              <p className="form-hint mt-1">
                {formatCurrency(coverage)} · {termLength}-year Simplified Issue Life
              </p>

              <div className="mt-5 divide-y divide-gray-100 border-t border-gray-100">
                <SummaryRow icon={<FileText className="h-3.5 w-3.5" />} label="Age" value={String(quoteAge)} />
                <SummaryRow icon={<FileText className="h-3.5 w-3.5" />} label="State" value={quoteState} />
                <SummaryRow icon={<FileText className="h-3.5 w-3.5" />} label="Coverage" value={formatCurrency(coverage)} />
                <SummaryRow icon={<Shield className="h-3.5 w-3.5" />} label="Product" value="Simplified Issue Life" />
                <SummaryRow icon={<Check className="h-3.5 w-3.5" />} label="Gender" value={personalInfo.gender.charAt(0).toUpperCase() + personalInfo.gender.slice(1)} />
                <SummaryRow icon={<XCircle className="h-3.5 w-3.5" />} label="Tobacco" value={tobacco ? 'Yes' : 'No'} />
                <SummaryRow icon={<Check className="h-3.5 w-3.5" />} label="Issue Type" value="Simplified" />
              </div>
            </div>

            <div className="border-t border-gray-100 bg-gray-50/50 px-6 py-4">
              <p className="text-[11px] leading-relaxed text-gray-500">
                This quote is an estimate based on the information provided and is not a guarantee of
                coverage. Rate locked at issue.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center justify-between py-3 text-sm text-gray-600 first:pt-0">
      <span className="flex items-center gap-2">
        <span className="text-gray-400">{icon}</span>
        {label}
      </span>
      <span className="font-medium text-gray-900">{value}</span>
    </div>
  )
}
