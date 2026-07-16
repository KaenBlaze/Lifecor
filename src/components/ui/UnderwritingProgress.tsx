import { CheckCircle, Circle, Loader2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/ui/Card'

const STEPS = [
  { label: 'Identity Verification', detail: 'Confirming applicant identity and address' },
  { label: 'Risk Analysis', detail: 'Evaluating prescription, MIB, and MVR records' },
  { label: 'Medical Review', detail: 'Reviewing health questionnaire responses' },
  { label: 'Pricing', detail: 'Calculating locked monthly premium' },
  { label: 'Policy Generation', detail: 'Preparing your coverage decision' },
]

const STEP_MS = 580

interface UnderwritingProgressProps {
  onComplete: () => void
  applicantName?: string
}

export function UnderwritingProgress({ onComplete, applicantName }: UnderwritingProgressProps) {
  const [activeStep, setActiveStep] = useState(0)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    if (activeStep > STEPS.length) return

    if (activeStep === STEPS.length) {
      const doneTimer = setTimeout(() => onCompleteRef.current(), 450)
      return () => clearTimeout(doneTimer)
    }

    const timer = setTimeout(() => setActiveStep((s) => s + 1), STEP_MS)
    return () => clearTimeout(timer)
  }, [activeStep])

  const progress = Math.min(100, Math.round((activeStep / STEPS.length) * 100))

  return (
    <div className="mx-auto w-full max-w-2xl animate-fade-in space-y-6">
      <div className="text-center">
        <h2 className="page-title text-center md:text-3xl">
          Cor Intelligence is reviewing your application
        </h2>
        <p className="page-lead mx-auto text-center">
          {applicantName
            ? `Running automated underwriting for ${applicantName}`
            : 'Running automated underwriting checks'}
        </p>
      </div>

      <Card className="p-6 md:p-8">
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#6F7782]">
            <span>Underwriting progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-lifecor-orange transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <ul className="space-y-4">
          {STEPS.map((step, i) => {
            const isComplete = i < activeStep
            const isActive = i === activeStep && activeStep < STEPS.length
            const isPending = i > activeStep

            return (
              <li
                key={step.label}
                className={`flex items-start gap-4 rounded-lg border px-4 py-3 transition-colors ${
                  isActive
                    ? 'border-lifecor-orange/30 bg-orange-50/40'
                    : isComplete
                      ? 'border-[#E8ECEF] bg-gray-50/50'
                      : 'border-transparent'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {isComplete && (
                    <CheckCircle className="h-5 w-5 text-lifecor-success animate-fade-in" />
                  )}
                  {isActive && <Loader2 className="h-5 w-5 animate-spin text-lifecor-orange" />}
                  {isPending && <Circle className="h-5 w-5 text-gray-300" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-semibold ${
                      isComplete ? 'text-[#21412E]' : isActive ? 'text-[#21412E]' : 'text-[#A1A9B3]'
                    }`}
                  >
                    {step.label}
                  </p>
                  <p
                    className={`mt-0.5 text-xs ${
                      isActive ? 'text-[#6F7782]' : isComplete ? 'text-[#6F7782]' : 'text-[#A1A9B3]'
                    }`}
                  >
                    {step.detail}
                  </p>
                </div>
                {isComplete && (
                  <span className="shrink-0 text-xs font-medium text-lifecor-success">Complete</span>
                )}
                {isActive && (
                  <span className="shrink-0 text-xs font-medium text-lifecor-orange">In progress</span>
                )}
              </li>
            )
          })}
        </ul>

        <p className="mt-6 border-t border-[#E8ECEF] pt-4 text-center text-xs text-[#A1A9B3]">
          Most applications receive a decision in under 60 seconds
        </p>
      </Card>
    </div>
  )
}
