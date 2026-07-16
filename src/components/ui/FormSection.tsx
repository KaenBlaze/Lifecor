import type { ReactNode } from 'react'

interface FormSectionProps {
  title: string
  description?: string
  children: ReactNode
  first?: boolean
}

export function FormSection({ title, description, children, first }: FormSectionProps) {
  return (
    <section className={first ? 'space-y-4' : 'space-y-4 border-t border-[#E8ECEF] pt-6'}>
      <div>
        <h3 className="form-section-title">{title}</h3>
        {description && <p className="form-section-lead">{description}</p>}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}
