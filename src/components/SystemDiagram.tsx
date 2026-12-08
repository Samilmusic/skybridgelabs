import { useId, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { DiagramNode } from '../data/services'

type Props = { title: string; caption: string; nodes: DiagramNode[]; edges: [string, string][]; tone?: 'dark' | 'light' }

const kindLabel: Record<NonNullable<DiagramNode['kind']>, string> = { source: 'Input', core: 'Processing', control: 'Control', output: 'Outcome' }

/** Interactive architecture diagram. Nodes are buttons; selecting one highlights its connections and shows its role. */
export default function SystemDiagram({ title, caption, nodes, edges, tone = 'dark' }: Props) {
  const [sel, setSel] = useState(nodes[Math.floor(nodes.length / 2)].id)
  const uid = useId()
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const selected = byId[sel]
  const linked = new Set(edges.filter(([a, b]) => a === sel || b === sel).flat())
  const dark = tone === 'dark'

  return (
    <figure className={`overflow-hidden rounded-[1.75rem] ${dark ? 'glass text-ivory' : 'glass-light text-ink'}`}>
      <div className={`flex flex-wrap items-baseline justify-between gap-2 border-b px-5 py-4 sm:px-7 ${dark ? 'hairline-dark' : 'hairline'}`}>
        <figcaption className="font-display text-lg">{title}</figcaption>
        <p className={`text-sm ${dark ? 'text-ivory/65' : 'text-mute'}`}>{caption}</p>
      </div>
      <div className="relative hidden aspect-[16/7] md:block">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <defs>
            <marker id={`${uid}-arr`} viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L6 3 L0 6z" fill={dark ? '#C47B94' : '#681D38'} /></marker>
          </defs>
          {edges.map(([a, b]) => {
            const A = byId[a], B = byId[b]
            const on = a === sel || b === sel
            const mx = (A.x + B.x) / 2
            return (
              <path key={a + b} d={`M${A.x} ${A.y} C ${mx} ${A.y}, ${mx} ${B.y}, ${B.x} ${B.y}`} fill="none" vectorEffect="non-scaling-stroke"
                stroke={on ? (dark ? '#E3B8C7' : '#681D38') : dark ? 'rgba(196,123,148,.3)' : 'rgba(104,29,56,.2)'} strokeWidth={on ? 1.8 : 1} strokeDasharray={on ? undefined : '3 4'} />
            )
          })}
        </svg>
        {nodes.map((n) => {
          const isSel = n.id === sel
          const isLinked = linked.has(n.id)
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={isSel}
              onClick={() => setSel(n.id)}
              onMouseEnter={() => setSel(n.id)}
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.82rem] font-medium transition-all duration-200 lg:text-sm ${
                isSel
                  ? dark ? 'bg-ivory text-burgundy-deep shadow-[0_0_0_6px_rgba(196,123,148,.18)]' : 'bg-burgundy text-ivory shadow-[0_0_0_6px_rgba(104,29,56,.12)]'
                  : isLinked
                    ? dark ? 'bg-burgundy text-ivory ring-1 ring-rose/50' : 'bg-white text-burgundy ring-1 ring-burgundy/40'
                    : dark ? 'bg-night/80 text-ivory/80 ring-1 ring-white/15 hover:ring-rose/50' : 'bg-white/80 text-ink/80 ring-1 ring-burgundy/10 hover:ring-burgundy/30'
              }`}
            >
              {n.label}
            </button>
          )
        })}
      </div>
      {/* Small screens: stacked selectable list */}
      <ol className="grid gap-2 p-4 md:hidden">
        {nodes.map((n) => (
          <li key={n.id}>
            <button type="button" aria-pressed={n.id === sel} onClick={() => setSel(n.id)} className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium ${n.id === sel ? (dark ? 'bg-ivory text-burgundy-deep' : 'bg-burgundy text-ivory') : dark ? 'bg-white/5 text-ivory/80' : 'bg-white text-ink/80'}`}>{n.label}</button>
          </li>
        ))}
      </ol>
      <div className={`border-t px-5 py-5 sm:px-7 ${dark ? 'hairline-dark' : 'hairline'}`} aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="grid gap-2 sm:grid-cols-[12rem_1fr] sm:gap-8">
            <div>
              <p className={`text-xs ${dark ? 'text-rose' : 'text-burgundy'}`}>{selected.kind ? kindLabel[selected.kind] : 'Component'}</p>
              <p className="mt-1 font-display text-xl">{selected.label}</p>
            </div>
            <p className={`max-w-2xl ${dark ? 'text-ivory/70' : 'text-ink/75'}`}>{selected.detail}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </figure>
  )
}
