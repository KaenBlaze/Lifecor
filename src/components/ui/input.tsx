import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-12 w-full rounded-2xl border border-black/10 bg-white px-5 text-sm text-gray-900 shadow-sm transition',
          'placeholder:text-gray-400',
          'focus-visible:border-lifecor-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lifecor-green/15',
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
