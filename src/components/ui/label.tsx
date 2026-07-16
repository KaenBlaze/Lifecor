import * as React from 'react'
import { cn } from '@/lib/utils'

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn(
        'mb-2 block text-[11px] font-semibold tracking-[0.12em] text-[#6F7782] uppercase',
        className,
      )}
      {...props}
    />
  )
}
