import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Home, Search, Compass, User } from 'lucide-react'
import { site } from '../content/site.js'
import { env, accountsOn, formsOn } from '../lib/env.js'

function PreviewBanner() {
  if (accountsOn && formsOn) return null
  return (
    <div className="no-print bg-gold-soft text-navy text-sm px-4 py-2 text-center border-b border-line">
      {env.preview ? 'Preview: ' : 'Setup in progress: '}
      {!accountsOn && 'accounts are not connected yet'}
      {!accountsOn && !formsOn && ' and '}
      {!formsOn && 'forms save drafts but do not send yet'}.
    </div>
  )
}

export default function Layout({ children }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const go = (e) => {
    e.preventDefault()
    navigate(`/search?q=${encodeURIComponent(q.trim())}`)
  }
  const tab = ({ isActive }) =>
    `flex flex-col items-center gap-0.5 text-xs font-semibold py-2 flex-1 ${isActive ? 'text-royal' : 'text-quiet'}`

  return (
    <div className="min-h-screen flex flex-col">
      <PreviewBanner />
      <header className="bg-royal text-white">
        <div className="h-1.5 bg-gold" />
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <span className="grid place-items-center w-11 h-11 rounded-full bg-gold text-navy font-extrabold text-sm shrink-0" aria-hidden="true">
              {site.monogram}
            </span>
            <span className="min-w-0">
              <span className="block font-extrabold text-lg leading-tight">{site.name}</span>
              <span className="block text-sm text-white/85 leading-tight">{site.tagline}</span>
            </span>
          </Link>
          <form onSubmit={go} className="sm:ml-auto flex gap-2 w-full sm:w-72" role="search">
            <label htmlFor="hub-search" className="sr-only">Search the hub</label>
            <input
              id="hub-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search the hub"
              className="field !bg-white !min-h-[40px] text-ink"
            />
            <button className="btn btn-gold !min-h-[40px] !px-3" aria-label="Search">
              <Search size={18} aria-hidden="true" />
            </button>
          </form>
        </div>
        <nav className="hidden sm:block bg-royal-dark" aria-label="Main">
          <div className="max-w-5xl mx-auto px-4 flex gap-6 text-sm font-semibold">
            {[['/', 'Home'], ['/start', 'Start Here'], ['/faq', 'FAQ'], ['/glance', 'Hub at a Glance'], ['/my-hub', 'My Hub']].map(([to, label]) => (
              <NavLink key={to} to={to} end className={({ isActive }) => `py-2.5 border-b-2 ${isActive ? 'border-gold text-white' : 'border-transparent text-white/85 hover:text-white'}`}>
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 pb-24 sm:pb-10">{children}</main>

      <footer className="no-print text-center text-sm text-quiet px-4 pb-24 sm:pb-8">
        {site.footer}
      </footer>

      <nav className="sm:hidden fixed bottom-0 inset-x-0 bg-white border-t border-line flex no-print" aria-label="Main">
        <NavLink to="/" end className={tab}><Home size={20} aria-hidden="true" />Home</NavLink>
        <NavLink to="/start" className={tab}><Compass size={20} aria-hidden="true" />Start</NavLink>
        <NavLink to="/search" className={tab}><Search size={20} aria-hidden="true" />Search</NavLink>
        <NavLink to="/my-hub" className={tab}><User size={20} aria-hidden="true" />My Hub</NavLink>
      </nav>
    </div>
  )
}
