import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  loading?: boolean
  children: ReactNode
}

const variants: Record<Variant, string> = {
  primary:
    'bg-[#FF5A2A] text-white hover:bg-[#E84E22] border border-transparent shadow-[0_4px_12px_rgba(255,90,42,0.2)]',
  secondary: 'bg-white text-[#21412E] border border-[#E8ECEF] hover:bg-[#F7F8FA]',
  accent:
    'bg-[#FF5A2A] text-white hover:bg-[#E84E22] border border-transparent shadow-[0_4px_12px_rgba(255,90,42,0.2)]',
  outline: 'border border-[#E8ECEF] bg-white text-[#21412E] hover:bg-[#F7F8FA]',
  ghost: 'text-[#6F7782] border border-transparent hover:bg-[#F7F8FA] hover:text-[#21412E]',
  danger: 'bg-red-600 text-white hover:bg-red-700 border border-transparent',
}

export function Button({
  variant = 'primary',
  loading,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-150',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'hover:scale-[1.02] active:scale-[0.99]',
        variants[variant],
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      )}
      {children}
    </button>
  )
}
