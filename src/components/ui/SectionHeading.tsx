import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  className?: string
}) {
  const alignClass = align === 'center' ? 'mx-auto text-center max-w-3xl' : 'text-left max-w-2xl'
  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal index={1}>
        <h2 className="h2 mt-3">{title}</h2>
      </Reveal>
      {description && (
        <Reveal index={2}>
          <p className="lead mt-5">{description}</p>
        </Reveal>
      )}
    </div>
  )
}
