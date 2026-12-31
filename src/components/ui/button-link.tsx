import type { AnchorHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const styles = {
  leaf: 'bg-leaf text-ink hover:bg-white',
  ink: 'bg-ink text-white hover:bg-brand',
}

export function ButtonLink({ variant = 'leaf', className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof styles }) {
  return (
    <a
      className={cn(
        'inline-flex h-14 items-center justify-center gap-2.5 rounded-full px-7 text-lg font-semibold whitespace-nowrap transition-[background-color,transform] duration-150 ease-out active:scale-[0.97]',
        styles[variant],
        className,
      )}
      {...props}
    />
  )
}
