import type { AnchorHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const styles = {
  primary: 'bg-leaf text-foreground hover:bg-leaf-bright',
  dark: 'bg-foreground text-white hover:bg-brand-deep',
  outline: 'border border-foreground/25 text-foreground hover:border-foreground',
}

export function ButtonLink({
  variant = 'primary',
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof styles }) {
  return (
    <a
      className={cn(
        'inline-flex h-12 items-center justify-center gap-2 rounded-md px-5 text-base font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]',
        styles[variant],
        className,
      )}
      {...props}
    />
  )
}
