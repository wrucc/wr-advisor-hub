import { Link } from 'react-router-dom'

// Supports **bold** and [link text](url) inside content strings.
// Links that start with "/" stay inside the hub; others open in a new tab.
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]*\))/g

export default function Inline({ text }) {
  if (!text) return null
  return String(text)
    .split(TOKEN)
    .map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
      const m = part.match(/^\[([^\]]+)\]\(([^)\s]*)\)$/)
      if (m) {
        const [, label, url] = m
        if (!url) return <span key={i} className="font-semibold text-quiet">{label} (link coming soon)</span>
        if (url.startsWith('/')) return <Link key={i} to={url}>{label}</Link>
        return <a key={i} href={url} target="_blank" rel="noopener noreferrer">{label}</a>
      }
      return part
    })
}
