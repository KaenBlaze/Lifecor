interface StepperProps {
  steps: string[]
  currentStep: number
}

export function Stepper({ steps, currentStep }: StepperProps) {
  return (
    <div className="mb-8 flex items-center gap-0 overflow-x-auto">
      {steps.map((step, i) => {
        const isActive = i === currentStep
        const isComplete = i < currentStep
        return (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  isActive
                    ? 'bg-lifecor-orange text-white'
                    : isComplete
                      ? 'bg-lifecor-navy text-white'
                      : 'bg-gray-200 text-[#6F7782]'
                }`}
              >
                {isComplete ? '✓' : i + 1}
              </div>
              <span
                className={`mt-1.5 hidden text-xs font-medium whitespace-nowrap sm:block ${
                  isActive ? 'text-lifecor-orange' : isComplete ? 'text-lifecor-navy' : 'text-[#A1A9B3]'
                }`}
              >
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`mx-2 h-0.5 w-8 sm:w-12 ${isComplete ? 'bg-lifecor-navy' : 'bg-gray-200'}`}
              />
            )}
          </div>
        )
      })}
    </div>
  )
}
