import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

export default function Faq({ items, tone = 'light' }: { items: { q: string; a: string }[]; tone?: 'light' | 'dark' }) {
  const [open, setOpen] = useState<number | null>(0)
  const id = useId()
  const dark = tone === 'dark'
  return (
    <div className={`divide-y border-y ${dark ? 'divide-white/10 border-white/10' : 'divide-burgundy/10 border-burgundy/10'}`}>
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.q}>
            <h3 className="font-sans">
              <button type="button" id={`${id}-b${i}`} aria-expanded={isOpen} aria-controls={`${id}-p${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-start justify-between gap-6 py-5 text-left text-[1.08rem] font-medium">
                {it.q}
                <Plus className={`mt-1 h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''} ${dark ? 'text-rose' : 'text-burgundy'}`} aria-hidden />
              </button>
            </h3>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className={`max-w-3xl pb-6 ${dark ? 'text-ivory/65' : 'text-ink/70'}`}>{it.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
