import React, { type ReactNode } from 'react'

/** A plain device shell around a sample screenshot. `cut` crops the bottom, so the phone rises from a line. */
export function Phone({
  src,
  alt,
  children,
  className = '',
  cut = false,
  loading = 'eager',
}: {
  src?: string
  alt?: string
  children?: ReactNode
  className?: string
  cut?: boolean
  loading?: 'eager' | 'lazy'
}) {
  return (
    <div
      className={`overflow-hidden border-[5px] border-[hsl(var(--ink-950))] bg-[hsl(var(--ink-950))] ${
        cut ? 'rounded-t-[26px] border-b-0' : 'rounded-[26px]'
      } ${className}`}
    >
      {children ?? (
        <img
          src={src}
          alt={alt ?? ''}
          loading={loading}
          className={`w-full object-cover object-top ${cut ? 'aspect-[9/16] rounded-t-[21px]' : 'aspect-[9/19] rounded-[21px]'}`}
        />
      )}
    </div>
  )
}
