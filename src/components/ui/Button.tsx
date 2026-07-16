import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  children: ReactNode
  loading?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-[#FF2200] text-white hover:bg-[#E01E00] focus-visible:ring-[#FF2200]/30 rounded-xl font-semibold shadow-none',
  secondary:
    'border border-[#E5E7EB] bg-white text-[#163824] hover:bg-[#F8FAFC] focus-visible:ring-[#163824]/15 rounded-xl font-medium shadow-none',
  ghost:
    'text-[#6B7280] hover:bg-[#F8FAFC] hover:text-[#163824] focus-visible:ring-[#163824]/15 rounded-xl font-medium',
  danger:
    'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500/30 rounded-xl font-semibold shadow-none',
  outline:
    'border border-[#E5E7EB] bg-white text-[#163824] hover:bg-[#F8FAFC] focus-visible:ring-[#163824]/15 rounded-xl font-medium shadow-none',
}

export function Button({
  variant = 'primary',
  children,
  loading,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  )
}
