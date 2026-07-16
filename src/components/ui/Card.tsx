import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}

export function Card({ children, className = '', onClick, hover }: CardProps) {
  const interactive = onClick || hover
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-[20px] border border-[#E8ECEF] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.04)]',
        interactive &&
          'cursor-pointer transition-all duration-150 hover:scale-[1.02] hover:shadow-[0_12px_28px_rgba(0,0,0,0.06)]',
        className,
      )}
    >
      {children}
    </div>
  )
}
