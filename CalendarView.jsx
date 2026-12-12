import { useHub } from '../lib/HubContext.jsx'
import Inline from './Inline.jsx'

// A list of dates. Admins can replace the rows without a rebuild by adding a site_content row
// whose key is "calendar:<item id>" and whose value is a list like the one in site.js.
export default function CalendarView({ item }) {
  const { siteContent } = useHub()
  const override = siteContent[`calendar:${item.id}`]
  const rows = Array.isArray(override) ? override : item.rows

  return (
    <div className="card overflow-hidden">
      <ul>
        {rows.map((r, i) => (
          <li key={i} className="flex gap-4 p-4 border-t border-line first:border-t-0">
            <span className="w-24 shrink-0 font-bold text-royal">{r.when}</span>
            <span className="min-w-0">
              <span className="block font-semibold text-navy"><Inline text={r.what} /></span>
              {r.who && <span className="block text-sm text-quiet">Who: {r.who}</span>}
              {r.note && <span className="block text-sm text-quiet mt-0.5"><Inline text={r.note} /></span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
