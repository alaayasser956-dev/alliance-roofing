import type { AnchorHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const styles = {
  primary: 'bg-leaf text-ink hover:bg-leaf-bright',
  light: 'bg-white text-ink hover:bg-stone',
  ghost: 'border border-white/50 text-white hover:border-white hover:bg-white/10',
  outline: 'border border-ink/30 text-ink hover:border-ink',
}

export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof styles }) {
  return (
    <a
      className={cn(
        'inline-flex h-13 items-center justify-center gap-2.5 px-6 text-base font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]',
        styles[variant],
        className,
      )}
      {...props}
    />
  )
}
