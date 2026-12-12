import { useState } from 'react'
import { ExternalLink, Info, AlertTriangle, RotateCcw } from 'lucide-react'
import Inline from './Inline.jsx'
import { local } from '../lib/storage.js'

function Checklist({ id, items, title }) {
  const [done, setDone] = useState(() => local.get(`check:${id}`, []))
  const toggle = (i) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i]
    setDone(next)
    local.set(`check:${id}`, next)
  }
  const clear = () => {
    setDone([])
    local.set(`check:${id}`, [])
  }
  return (
    <div className="card p-4 my-4">
      <div className="flex items-center justify-between gap-3 mb-2">
        <p className="font-bold text-navy">{title || 'Checklist'}</p>
        <span className="text-sm text-quiet">{done.length} of {items.length} done</span>
      </div>
      <ul className="space-y-1">
        {items.map((text, i) => (
          <li key={i}>
            <label className="flex items-start gap-3 py-1.5 cursor-pointer">
              <input type="checkbox" className="mt-1 w-5 h-5 accent-royal shrink-0" checked={done.includes(i)} onChange={() => toggle(i)} />
              <span className={done.includes(i) ? 'text-quiet line-through' : ''}><Inline text={text} /></span>
            </label>
          </li>
        ))}
      </ul>
      {done.length > 0 && (
        <button onClick={clear} className="no-print mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-royal">
          <RotateCcw size={14} aria-hidden="true" />Clear all ticks
        </button>
      )}
      <p className="text-xs text-quiet mt-2">Ticks are saved on this device only.</p>
    </div>
  )
}

function LinkList({ items }) {
  return (
    <ul className="grid gap-2 my-4">
      {items.map((l, i) => (
        <li key={i}>
          {l.url ? (
            <a href={l.url} target="_blank" rel="noopener noreferrer" className="card flex items-start gap-3 p-3 hover:border-royal">
              <ExternalLink size={18} className="text-royal mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-semibold text-royal">{l.label}<span className="sr-only"> (opens in a new tab)</span></span>
                {l.note && <span className="block text-sm text-quiet">{l.note}</span>}
              </span>
            </a>
          ) : (
            <div className="card flex items-start gap-3 p-3 bg-page">
              <ExternalLink size={18} className="text-quiet mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-semibold text-quiet">{l.label} — link coming soon</span>
                {l.note && <span className="block text-sm text-quiet">{l.note}</span>}
              </span>
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

export default function Blocks({ blocks, itemId }) {
  return (
    <div className="prose-hub">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h':
            return <h2 key={i} className="text-lg font-bold text-navy mt-6 mb-1">{b.text}</h2>
          case 'p':
            return <p key={i}><Inline text={b.text} /></p>
          case 'list':
            return (
              <ul key={i} className="list-disc pl-6 my-3 space-y-1.5">
                {b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}
              </ul>
            )
          case 'steps':
            return (
              <ol key={i} className="my-4 space-y-3">
                {b.items.map((t, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="grid place-items-center w-7 h-7 rounded-full bg-royal text-white text-sm font-bold shrink-0">{j + 1}</span>
                    <span className="pt-0.5"><Inline text={t} /></span>
                  </li>
                ))}
              </ol>
            )
          case 'checklist':
            return <Checklist key={i} id={`${itemId}-${b.id || i}`} items={b.items} title={b.title} />
          case 'links':
            return <LinkList key={i} items={b.items} />
          case 'note': {
            const warn = b.tone === 'warn'
            return (
              <div key={i} className={`flex gap-3 rounded-xl p-4 my-4 border ${warn ? 'bg-[#fef2f2] border-[#fecaca]' : 'bg-gold-soft border-[#f1dfa6]'}`}>
                {warn ? <AlertTriangle size={20} className="text-bad shrink-0 mt-0.5" aria-hidden="true" /> : <Info size={20} className="text-navy shrink-0 mt-0.5" aria-hidden="true" />}
                <div className="text-navy"><Inline text={b.text} /></div>
              </div>
            )
          }
          case 'table':
            return (
              <div key={i} className="overflow-x-auto my-4 card">
                <table className="w-full text-sm">
                  <thead className="bg-mist text-navy text-left">
                    <tr>{b.head.map((h, j) => <th key={j} className="px-3 py-2 font-bold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="border-t border-line align-top">
                        {r.map((c, k) => <td key={k} className="px-3 py-2"><Inline text={c} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          default:
            return null
        }
      })}
    </div>
  )
}
