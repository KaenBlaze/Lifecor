interface PageHeaderProps {
  title: string
  description?: string
  className?: string
}

export function PageHeader({ title, description, className = '' }: PageHeaderProps) {
  return (
    <div className={`mb-6 ${className}`}>
      <h1 className="page-title">{title}</h1>
      {description && <p className="page-lead">{description}</p>}
    </div>
  )
}
