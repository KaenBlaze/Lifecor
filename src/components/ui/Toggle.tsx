interface ToggleProps {
  value: boolean
  onChange: (value: boolean) => void
  labelYes?: string
  labelNo?: string
}

export function Toggle({ value, onChange, labelYes = 'Yes', labelNo = 'No' }: ToggleProps) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 p-1">
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`rounded-md px-4 py-2 text-sm font-medium transition ${
          !value
            ? 'border border-lifecor-orange bg-orange-50 text-lifecor-orange'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        {labelNo}
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`rounded-md px-4 py-2 text-sm font-medium transition ${
          value
            ? 'border border-lifecor-orange bg-orange-50 text-lifecor-orange'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        {labelYes}
      </button>
    </div>
  )
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label?: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? 'bg-lifecor-navy' : 'bg-gray-300'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`}
        />
      </button>
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  )
}
