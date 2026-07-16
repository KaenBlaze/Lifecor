import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-xl border border-[#E8ECEF] bg-white px-4 text-base text-[#21412E] transition duration-150 md:text-sm',
          'placeholder:text-[#A1A9B3]',
          'focus-visible:border-[#FF5A2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A2A]/20',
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
