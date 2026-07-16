interface ToggleProps {
  value: boolean
  onChange: (value: boolean) => void
  labelYes?: string
  labelNo?: string
}

export function Toggle({ value, onChange, labelYes = 'Yes', labelNo = 'No' }: ToggleProps) {
  return (
    <div className="inline-flex overflow-hidden rounded-xl border border-[#E8ECEF]">
      <button
        type="button"
        onClick={() => onChange(false)}
        className={`px-8 py-2.5 text-sm font-medium transition duration-150 ${
          !value
            ? 'bg-[#FFF1EC] text-[#FF5A2A]'
            : 'bg-[#F7F8FA] text-[#6F7782]'
        }`}
      >
        {labelNo}
      </button>
      <button
        type="button"
        onClick={() => onChange(true)}
        className={`px-8 py-2.5 text-sm font-medium transition duration-150 ${
          value
            ? 'bg-[#FFF1EC] text-[#FF5A2A]'
            : 'bg-[#F7F8FA] text-[#6F7782]'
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
        className={`relative h-6 w-11 rounded-full transition-colors duration-150 ${checked ? 'bg-[#173F2C]' : 'bg-[#E8ECEF]'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] transition-transform duration-150 ${checked ? 'translate-x-5' : ''}`}
        />
      </button>
      {label && <span className="text-sm text-[#6F7782]">{label}</span>}
    </label>
  )
}
