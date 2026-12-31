import { cn } from '@/lib/utils'

/**
 * The roofline from the Alliance logo, used as the top edge of a section.
 * It hangs above its parent, in the parent's colour, with the green band riding on it.
 */
export function RoofEdge({ colour, band = '#b2d852', className }: { colour: string; band?: string; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="-360 0 720 132"
      preserveAspectRatio="xMidYMax meet"
      className={cn('pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[clamp(4.5rem,11vw,10.5rem)] w-full overflow-visible', className)}
    >
      <path d="M-4000 132V104H-150L-14 32Q0 25 14 32L150 104H4000V132Z" fill={colour} />
      <path d="M78 56V6L100 17V68Z" fill={band} />
      <path d="M-4000 90H-154L-14 16Q0 9 14 16L154 90H4000V104H150L14 32Q0 25-14 32L-150 104H-4000Z" fill={band} />
    </svg>
  )
}
