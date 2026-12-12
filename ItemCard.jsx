import { Link } from 'react-router-dom'
import { ChevronRight, Lock } from 'lucide-react'
import Icon, { typeIcon, typeLabel } from './Icon.jsx'
import { isGated } from '../lib/content.js'

export default function ItemCard({ item }) {
  return (
    <Link to={`/i/${item.id}`} className="card flex items-center gap-3 p-4 hover:border-royal transition-colors">
      <span className="grid place-items-center w-10 h-10 rounded-xl bg-mist text-royal shrink-0">
        <Icon name={item.icon || typeIcon[item.type]} size={20} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-navy">{item.title}</span>
        {item.summary && <span className="block text-sm text-quiet mt-0.5">{item.summary}</span>}
        <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-quiet">
          <span className="px-2 py-0.5 rounded-full bg-gold-soft text-navy">{typeLabel[item.type]}</span>
          {isGated(item) && (
            <span className="inline-flex items-center gap-1"><Lock size={12} aria-hidden="true" />Access code</span>
          )}
        </span>
      </span>
      <ChevronRight size={20} className="text-quiet shrink-0" aria-hidden="true" />
    </Link>
  )
}
