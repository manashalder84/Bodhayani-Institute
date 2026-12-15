import { BookOpen } from 'lucide-react'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-foreground">
      <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${light ? 'bg-accent text-foreground' : 'bg-primary text-primary-foreground'}`} aria-hidden="true"><BookOpen size={22} strokeWidth={2} /></span>
      <span className="font-display text-base font-semibold leading-tight tracking-tight sm:text-lg">Bodhayani <span className="block text-xs font-medium tracking-normal opacity-75 sm:text-sm">Coaching Center</span></span>
    </span>
  )
}
