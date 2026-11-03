import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  action?: ReactNode
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  action,
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <div
      className={cn(
        'flex flex-col gap-6 md:flex-row md:items-end md:justify-between',
        isCenter && 'md:flex-col md:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', isCenter && 'mx-auto text-center')}>
        {eyebrow ? (
          <p
            className={cn(
              'mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]',
              tone === 'dark' ? 'text-amber-glow' : 'text-brand',
            )}
          >
            <span className="inline-block size-1.5 rounded-full bg-current" />
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={cn(
            'font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-4xl lg:text-5xl',
            tone === 'dark' ? 'text-cream' : 'text-ink',
          )}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              'mt-4 text-base leading-relaxed sm:text-lg',
              tone === 'dark' ? 'text-cream/65' : 'text-ink-muted',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
