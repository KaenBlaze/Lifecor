interface ToggleProps {
  value: boolean
  onChange: (value: boolean) => void
  labelYes?: string
  labelNo?: string
}

export function Toggle({ value, onChange, labelYes = 'Yes', labelNo = 'No' }: ToggleProps) {
  return (
    <div className="inline-flex overflow-hidden rounded-2xl border border-[#DCD7CD]">
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`px-8 py-2.5 text-sm font-medium transition ${
          !value
            ? 'bg-[rgba(244,102,34,0.1)] text-[#FF2200]'
            : 'bg-[#F9F3E6] text-[rgba(10,20,14,0.7)]'
        }`}
      >
        {labelNo}
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`px-8 py-2.5 text-sm font-medium transition ${
          value
            ? 'bg-[rgba(244,102,34,0.1)] text-[#FF2200]'
            : 'bg-[#F9F3E6] text-[rgba(10,20,14,0.7)]'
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
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? 'bg-[#163824]' : 'bg-[#DCD7CD]'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] transition-transform ${checked ? 'translate-x-5' : ''}`}
        />
      </button>
      {label && <span className="text-sm text-gray-700">{label}</span>}
    </label>
  )
}
