import { cn } from '@/lib/utils'

/**
 * Official Lifecor spark mark.
 * Sharp 90° outer corners — never apply border-radius.
 */
export function LifecorIcon({
  className,
  title = 'Lifecor',
}: {
  className?: string
  title?: string
}) {
  return (
    <img
      src="/brand/lifecor-star-orange.png"
      alt={title}
      width={72}
      height={72}
      className={cn('shrink-0 object-contain', className)}
      style={{ borderRadius: 0 }}
      draggable={false}
    />
  )
}
