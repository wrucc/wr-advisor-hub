import { Link } from 'react-router-dom'
import { ChevronRight, Compass, Lock, Megaphone, Star } from 'lucide-react'
import { site } from '../content/site.js'
import { itemById } from '../lib/content.js'
import { useHub } from '../lib/HubContext.jsx'
import Icon from '../components/Icon.jsx'
import Inline from '../components/Inline.jsx'
import ItemCard from '../components/ItemCard.jsx'

export default function Home() {
  const { siteContent, favorites } = useHub()
  const announcement = siteContent.announcement || site.announcement
  const favs = favorites.map((id) => itemById[id]).filter(Boolean).slice(0, 4)

  return (
    <div className="space-y-6">
      <section className="card p-5 sm:p-6 bg-gradient-to-br from-white to-mist">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">{site.welcomeTitle}</h1>
        <p className="mt-2 text-quiet max-w-2xl"><Inline text={site.welcome} /></p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/start" className="btn btn-gold"><Compass size={18} aria-hidden="true" />Start Here</Link>
          <Link to="/my-hub" className="btn btn-ghost">My Hub</Link>
        </div>
      </section>

      {announcement && (
        <section className="flex gap-3 rounded-2xl p-4 bg-navy text-white" aria-label="Announcement">
          <Megaphone size={22} className="text-gold shrink-0 mt-0.5" aria-hidden="true" />
          <p className="prose-hub [&_a]:text-gold"><Inline text={announcement} /></p>
        </section>
      )}

      {favs.length > 0 && (
        <section>
          <h2 className="flex items-center gap-2 font-bold text-navy mb-3"><Star size={18} className="text-gold" aria-hidden="true" />Your favorites</h2>
          <div className="grid sm:grid-cols-2 gap-3">{favs.map((it) => <ItemCard key={it.id} item={it} />)}</div>
        </section>
      )}

      <section>
        <h2 className="font-bold text-navy mb-3">Sections</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {site.sections.map((s) => (
            <Link key={s.id} to={`/s/${s.id}`} className="card p-5 flex gap-4 hover:border-royal transition-colors">
              <span className="grid place-items-center w-12 h-12 rounded-xl bg-royal text-white shrink-0">
                <Icon name={s.icon} size={24} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 font-bold text-navy text-lg">
                  {s.title}
                  {s.gated && <Lock size={15} className="text-quiet" aria-label="Access code needed" />}
                </span>
                <span className="block text-sm text-quiet mt-1">{s.blurb}</span>
                <span className="block text-xs font-semibold text-royal mt-2">{s.items.length} items</span>
              </span>
              <ChevronRight size={20} className="text-quiet self-center shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
