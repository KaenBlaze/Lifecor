interface PageHeaderProps {
  title: string
  description?: string
  className?: string
}

export function PageHeader({ title, description, className = '' }: PageHeaderProps) {
  return (
    <div className={`mb-8 ${className}`}>
      <p className="text-xs font-semibold tracking-[1.92px] text-[#FF5A2A] uppercase">{title}</p>
      <h1 className="mt-2 text-[1.75rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#21412E] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
        {title}
      </h1>
      {description && <p className="mt-2 max-w-xl text-base leading-6 text-[#6F7782]">{description}</p>}
    </div>
  )
}
