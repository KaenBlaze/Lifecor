import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-12 w-full rounded-xl border border-[#E5E7EB] bg-white px-4 text-base text-[#163824] transition sm:px-5 md:text-sm',
          'placeholder:text-[#919EAB]',
          'focus-visible:border-[#163824] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#163824]/15',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        ref={ref}
        {...props}
      />
    )
  },
)
Input.displayName = 'Input'
