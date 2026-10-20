import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn(
        'group rounded-3xl border border-ink/5 bg-white p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl',
        className,
      )}
      {...props}
    />
  )
}
