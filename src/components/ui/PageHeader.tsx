interface PageHeaderProps {
  title: string
  description?: string
  className?: string
}

export function PageHeader({ title, description, className = '' }: PageHeaderProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <h1 className="text-[32px] font-semibold leading-[39px] text-[#163824]">{title}</h1>
      {description && (
        <p className="mt-2 max-w-xl text-sm leading-5 text-[#6B7280]">{description}</p>
      )}
    </div>
  )
}
