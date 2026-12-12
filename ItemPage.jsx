import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ExternalLink, Printer, Star } from 'lucide-react'
import { itemById, sectionOfItem, isGated } from '../lib/content.js'
import { useHub } from '../lib/HubContext.jsx'
import Blocks from '../components/Blocks.jsx'
import FormView from '../components/FormView.jsx'
import CalendarView from '../components/CalendarView.jsx'
import Gate from '../components/Gate.jsx'
import Inline from '../components/Inline.jsx'
import { typeLabel } from '../components/Icon.jsx'
import NotFound from './NotFound.jsx'

function Body({ item }) {
  const gated = isGated(item)
  return (
    <div className="space-y-4">
      {item.intro && <div className="prose-hub text-ink"><Inline text={item.intro} /></div>}
      {item.type === 'link' && (
        <div className="card p-5">
          {item.url ? (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <ExternalLink size={18} aria-hidden="true" />Open {item.platform ? `in ${item.platform}` : 'link'}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <p className="font-semibold text-quiet">This link is coming soon.</p>
          )}
          {item.note && <p className="text-sm text-quiet mt-3"><Inline text={item.note} /></p>}
        </div>
      )}
      {item.type === 'calendar' && <CalendarView item={item} />}
      {item.blocks && <Blocks blocks={item.blocks} itemId={item.id} />}
      {item.type === 'form' && <FormView item={item} gated={gated} />}
    </div>
  )
}

export default function ItemPage() {
  const { itemId } = useParams()
  const item = itemById[itemId]
  const { favorites, toggleFavorite, markUsed } = useHub()

  useEffect(() => {
    if (item) markUsed(item.id)
    window.scrollTo(0, 0)
  }, [item, markUsed])

  if (!item) return <NotFound />
  const section = sectionOfItem[item.id]
  const fav = favorites.includes(item.id)

  return (
    <article className="space-y-4 max-w-3xl">
      <nav aria-label="Breadcrumb" className="no-print text-sm font-semibold text-royal flex items-center gap-1 flex-wrap">
        <Link to="/">Home</Link>
        <ChevronLeft size={14} className="rotate-180 text-quiet" aria-hidden="true" />
        <Link to={`/s/${section.id}`}>{section.title}</Link>
      </nav>
      <header>
        <span className="inline-block px-2 py-0.5 rounded-full bg-gold-soft text-navy text-xs font-bold">{typeLabel[item.type]}</span>
        <h1 className="text-2xl font-extrabold text-navy mt-2">{item.title}</h1>
        {item.summary && <p className="text-quiet mt-1">{item.summary}</p>}
        <div className="no-print flex flex-wrap gap-2 mt-3">
          <button className="btn btn-ghost !min-h-[40px]" onClick={() => toggleFavorite(item.id)} aria-pressed={fav}>
            <Star size={17} className={fav ? 'fill-gold text-gold' : ''} aria-hidden="true" />
            {fav ? 'In favorites' : 'Add to favorites'}
          </button>
          {item.type === 'guide' && (
            <button className="btn btn-ghost !min-h-[40px]" onClick={() => window.print()}>
              <Printer size={17} aria-hidden="true" />Print
            </button>
          )}
        </div>
      </header>
      {isGated(item) ? <Gate><Body item={item} /></Gate> : <Body item={item} />}
    </article>
  )
}
