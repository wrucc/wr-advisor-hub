import { Link, useParams } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { sectionById } from '../lib/content.js'
import Icon from '../components/Icon.jsx'
import Inline from '../components/Inline.jsx'
import ItemCard from '../components/ItemCard.jsx'
import Gate from '../components/Gate.jsx'
import NotFound from './NotFound.jsx'

export default function SectionPage() {
  const { sectionId } = useParams()
  const section = sectionById[sectionId]
  if (!section) return <NotFound />

  const list = (
    <div className="grid gap-3">
      {section.items.map((it) => <ItemCard key={it.id} item={it} />)}
    </div>
  )

  return (
    <div className="space-y-5">
      <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-royal"><ChevronLeft size={16} aria-hidden="true" />Home</Link>
      <div className="flex gap-4 items-start">
        <span className="grid place-items-center w-12 h-12 rounded-xl bg-royal text-white shrink-0"><Icon name={section.icon} size={24} /></span>
        <div>
          <h1 className="text-2xl font-extrabold text-navy">{section.title}</h1>
          <p className="text-quiet mt-1 prose-hub"><Inline text={section.intro || section.blurb} /></p>
        </div>
      </div>
      {section.gated ? <Gate>{list}</Gate> : list}
    </div>
  )
}
