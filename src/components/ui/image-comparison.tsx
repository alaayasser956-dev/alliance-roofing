import type { ReactNode } from 'react'
import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Side {
  src: string
  alt: string
  label: string
}

// Adapted from Image Comparison by Motion Primitives (21st.dev/@ibelick/components/image-comparison, MIT).
// The drag handling is a native range input, so it also works by keyboard and lets phones scroll past it.
export function ImageComparison({ before, after, className, children }: { before: Side; after: Side; className?: string; children?: ReactNode }) {
  const [at, setAt] = useState(52)
  const tag = 'pointer-events-none absolute top-4 bg-ink/85 px-3 py-1.5 text-sm font-semibold text-white transition-opacity duration-200'
  return (
    <div className={cn('group relative overflow-hidden select-none', className)}>
      <img src={after.src} alt={after.alt} className="absolute inset-0 size-full object-cover" />
      <img src={before.src} alt={before.alt} className="absolute inset-0 size-full object-cover" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }} />
      <span className={cn(tag, 'left-4', at < 22 && 'opacity-0')}>{before.label}</span>
      <span className={cn(tag, 'right-4', at > 78 && 'opacity-0')}>{after.label}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-lg group-has-focus-visible:outline-3 group-has-focus-visible:outline-offset-3 group-has-focus-visible:outline-leaf">
          <MoveHorizontal aria-hidden className="size-6" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={at}
        onChange={(e) => setAt(Number(e.target.value))}
        aria-label={`Compare: ${before.label} to ${after.label}`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
      {children}
    </div>
  )
}
