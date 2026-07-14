interface PageHeaderProps {
  title: string
  description?: string
  className?: string
}

export function PageHeader({ title, description, className = '' }: PageHeaderProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">{title}</p>
      <h1 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#0A140E] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
        {title}
      </h1>
      {description && <p className="mt-2 max-w-xl text-base leading-6 text-[#4D5950]">{description}</p>}
    </div>
  )
}
