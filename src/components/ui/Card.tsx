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
      className={`rounded-[25px] border border-[rgba(145,158,171,0.12)] bg-white p-5 ${interactive ? 'cursor-pointer transition hover:border-[#163824]/15' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
