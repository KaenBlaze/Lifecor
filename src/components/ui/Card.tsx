import type { ReactNode } from 'react'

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
      className={`rounded-xl border border-gray-100 bg-white p-5 shadow-sm ${interactive ? 'cursor-pointer transition-shadow hover:shadow-md' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
