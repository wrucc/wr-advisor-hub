import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronDown, Printer } from 'lucide-react'
import { site } from '../content/site.js'
import { itemById, search } from '../lib/content.js'
import ItemCard from '../components/ItemCard.jsx'
import Inline from '../components/Inline.jsx'
import Blocks from '../components/Blocks.jsx'
import { typeLabel } from '../components/Icon.jsx'

export function StartPage() {
  return (
    <div className="space-y-5 max-w-3xl">
      <h1 className="text-2xl font-extrabold text-navy">Start Here</h1>
      <p className="text-quiet"><Inline text={site.startIntro} /></p>
      <ol className="space-y-3">
        {site.startHere.map((step, i) => {
          const item = step.itemId && itemById[step.itemId]
          return (
            <li key={i} className="card p-4 flex gap-3">
              <span className="grid place-items-center w-8 h-8 rounded-full bg-royal text-white font-bold shrink-0">{i + 1}</span>
              <div className="min-w-0">
                <p className="font-semibold text-navy"><Inline text={step.text} /></p>
                {item && <Link to={`/i/${item.id}`} className="text-sm font-semibold text-royal underline underline-offset-2">Open: {item.title}</Link>}
              </div>
            </li>
          )
        })}
      </ol>
      {site.startBlocks && <Blocks blocks={site.startBlocks} itemId="start" />}
    </div>
  )
}

export function FaqPage() {
  return (
    <div className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-extrabold text-navy">Questions and answers</h1>
      <p className="text-quiet">Tap a question to see the answer.</p>
      <div className="space-y-2">
        {site.faq.map((f, i) => (
          <details key={i} className="card group">
            <summary className="flex items-center justify-between gap-3 p-4 cursor-pointer font-semibold text-navy list-none">
              {f.q}
              <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="px-4 pb-4 prose-hub text-ink"><Inline text={f.a} /></div>
          </details>
        ))}
      </div>
    </div>
  )
}

export function SearchPage() {
  const [params, setParams] = useSearchParams()
  const [q, setQ] = useState(params.get('q') || '')
  const results = search(params.get('q') || '')
  return (
    <div className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-extrabold text-navy">Search</h1>
      <form onSubmit={(e) => { e.preventDefault(); setParams({ q }) }} className="flex gap-2" role="search">
        <label htmlFor="page-search" className="sr-only">Search the hub</label>
        <input id="page-search" className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try: deadline, transition, report" />
        <button className="btn btn-primary">Search</button>
      </form>
      {params.get('q') && <p className="text-quiet" aria-live="polite">{results.length} result{results.length === 1 ? '' : 's'}</p>}
      <div className="grid gap-3">{results.map((it) => <ItemCard key={it.id} item={it} />)}</div>
    </div>
  )
}

export function GlancePage() {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h1 className="text-2xl font-extrabold text-navy">{site.name} at a Glance</h1>
        <button className="btn btn-ghost no-print" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />Print</button>
      </div>
      <p className="text-quiet">Every section and item on one page. It prints as a summary of the whole hub.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {site.sections.map((s) => (
          <section key={s.id} className="card p-4">
            <h2 className="font-bold text-royal">{s.title}{s.gated ? ' (access code)' : ''}</h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              {s.items.map((it) => (
                <li key={it.id}>
                  <Link to={`/i/${it.id}`} className="font-semibold text-navy">{it.title}</Link>
                  <span className="text-quiet"> · {typeLabel[it.type]}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

export function NotFoundPage() {
  return (
    <div className="card p-6 text-center max-w-md mx-auto">
      <h1 className="text-xl font-extrabold text-navy">Page not found</h1>
      <p className="text-quiet mt-2">That page may have moved. Try searching, or go back home.</p>
      <Link to="/" className="btn btn-primary mt-4">Go home</Link>
    </div>
  )
}
