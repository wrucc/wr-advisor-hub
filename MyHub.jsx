import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Clock, FileText, Loader2, LogOut, PenLine, Star, UserCircle } from 'lucide-react'
import { site } from '../content/site.js'
import { itemById } from '../lib/content.js'
import { useHub } from '../lib/HubContext.jsx'
import { local } from '../lib/storage.js'
import { accountsOn } from '../lib/env.js'
import { signIn, signUp, resetPassword, setNewPassword, signOut, loadProfile, saveProfile } from '../lib/supabase.js'
import ItemCard from '../components/ItemCard.jsx'

function Panel({ icon: I, title, children }) {
  return (
    <section className="card p-5">
      <h2 className="flex items-center gap-2 font-bold text-navy mb-3"><I size={19} className="text-royal" aria-hidden="true" />{title}</h2>
      {children}
    </section>
  )
}

function AuthPanel() {
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [state, setState] = useState({ status: 'idle' })

  const submit = async (e) => {
    e.preventDefault()
    setState({ status: 'busy' })
    const clean = email.trim().toLowerCase()
    let res
    if (mode === 'signin') res = await signIn(clean, password)
    if (mode === 'signup') res = await signUp(clean, password)
    if (mode === 'reset') res = await resetPassword(clean)
    if (res.error) return setState({ status: 'error', message: res.error.message })
    if (mode === 'signup') return setState({ status: 'note', message: 'Account created. Check your email and tap the confirmation link, then sign in.' })
    if (mode === 'reset') return setState({ status: 'note', message: 'If there is an account for that email, a reset link is on its way.' })
    setState({ status: 'idle' })
  }

  return (
    <form onSubmit={submit} className="space-y-3 max-w-sm">
      <div className="flex gap-2" role="tablist">
        {[['signin', 'Sign in'], ['signup', 'Create an account']].map(([m, label]) => (
          <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => { setMode(m); setState({ status: 'idle' }) }}
            className={`px-3 py-1.5 rounded-full text-sm font-semibold ${mode === m ? 'bg-royal text-white' : 'bg-mist text-navy'}`}>{label}</button>
        ))}
      </div>
      <div>
        <label htmlFor="auth-email" className="block font-semibold text-navy mb-1">Email</label>
        <input id="auth-email" type="email" className="field" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
      </div>
      {mode !== 'reset' && (
        <div>
          <label htmlFor="auth-pass" className="block font-semibold text-navy mb-1">Password</label>
          <input id="auth-pass" type="password" className="field" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} required />
          <p className="text-xs text-quiet mt-1">At least 8 characters.</p>
        </div>
      )}
      {state.status === 'error' && <p role="alert" className="text-bad font-semibold text-sm">{state.message}</p>}
      {state.status === 'note' && <p role="status" className="text-good font-semibold text-sm">{state.message}</p>}
      <button className="btn btn-primary w-full" disabled={state.status === 'busy'}>
        {state.status === 'busy' && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
        {mode === 'signin' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}
      </button>
      <button type="button" className="text-sm font-semibold text-royal" onClick={() => setMode(mode === 'reset' ? 'signin' : 'reset')}>
        {mode === 'reset' ? 'Back to sign in' : 'Forgot your password?'}
      </button>
    </form>
  )
}

function NewPassword() {
  const { setRecovering } = useHub()
  const [password, setPassword] = useState('')
  const [msg, setMsg] = useState('')
  const save = async (e) => {
    e.preventDefault()
    const { error } = await setNewPassword(password)
    if (error) return setMsg(error.message)
    setRecovering(false)
  }
  return (
    <form onSubmit={save} className="space-y-3 max-w-sm">
      <label htmlFor="new-pass" className="block font-semibold text-navy">New password</label>
      <input id="new-pass" type="password" className="field" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" required />
      {msg && <p role="alert" className="text-bad text-sm font-semibold">{msg}</p>}
      <button className="btn btn-primary">Save new password</button>
    </form>
  )
}

function ProfileForm({ user }) {
  const [profile, setProfile] = useState(null)
  const [saved, setSaved] = useState('')
  useEffect(() => { loadProfile(user.id).then((p) => setProfile(p || {})) }, [user.id])
  if (!profile) return <p className="text-quiet">Loading your profile…</p>

  const set = (k, v) => setProfile((p) => ({ ...p, [k]: v }))
  const save = async (e) => {
    e.preventDefault()
    const { error } = await saveProfile(user.id, { full_name: profile.full_name, chapter: profile.chapter, role: profile.role, area: profile.area })
    setSaved(error ? error.message : 'Profile saved.')
  }
  const fields = [
    ['full_name', 'Your name', null],
    ['chapter', site.profile.chapterLabel, site.profile.chapters],
    ['role', 'Your role', site.profile.roles],
    ['area', 'Your area', site.profile.areas],
  ]
  return (
    <form onSubmit={save} className="space-y-3 max-w-md">
      <p className="text-sm text-quiet">Signed in as <strong>{user.email}</strong></p>
      {fields.map(([k, label, options]) => (
        <div key={k}>
          <label htmlFor={`p-${k}`} className="block font-semibold text-navy mb-1">{label}</label>
          {options ? (
            <select id={`p-${k}`} className="field" value={profile[k] || ''} onChange={(e) => set(k, e.target.value)}>
              <option value="">Pick one</option>
              {options.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input id={`p-${k}`} className="field" value={profile[k] || ''} onChange={(e) => set(k, e.target.value)} />
          )}
        </div>
      ))}
      {saved && <p role="status" className="text-sm font-semibold text-good">{saved}</p>}
      <div className="flex gap-3 flex-wrap">
        <button className="btn btn-primary">Save my profile</button>
        <button type="button" className="btn btn-ghost" onClick={signOut}><LogOut size={17} aria-hidden="true" />Sign out</button>
      </div>
    </form>
  )
}

export default function MyHub() {
  const { favorites, recents, docs, user, recovering } = useHub()
  const favItems = favorites.map((id) => itemById[id]).filter(Boolean)
  const recentItems = recents.map((id) => itemById[id]).filter(Boolean)
  const drafts = Object.values(itemById).filter((it) => it.type === 'form' && Object.values(local.get(`draft:${it.id}`, {})).some((v) => v && v !== user?.email && (!Array.isArray(v) || v.length)))

  return (
    <div className="space-y-5 max-w-3xl">
      <h1 className="text-2xl font-extrabold text-navy">My Hub</h1>

      <Panel icon={UserCircle} title="Account">
        {!accountsOn ? (
          <p className="text-quiet">Accounts are not connected yet. Favorites, drafts and checklists still save on this device.</p>
        ) : recovering ? <NewPassword /> : user ? <ProfileForm user={user} /> : <AuthPanel />}
      </Panel>

      <Panel icon={Star} title="Favorites">
        {favItems.length ? <div className="grid gap-3">{favItems.map((it) => <ItemCard key={it.id} item={it} />)}</div>
          : <p className="text-quiet">Tap “Add to favorites” on any item to keep it here.</p>}
      </Panel>

      <Panel icon={PenLine} title="Drafts in progress">
        {drafts.length ? <div className="grid gap-3">{drafts.map((it) => <ItemCard key={it.id} item={it} />)}</div>
          : <p className="text-quiet">Forms you start but do not send show up here.</p>}
      </Panel>

      <Panel icon={FileText} title="Your Google Docs">
        {docs.length ? (
          <ul className="space-y-2">
            {docs.map((d, i) => (
              <li key={i}><a href={d.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-royal underline underline-offset-2">{d.title}</a>
                <span className="text-sm text-quiet"> · {new Date(d.date).toLocaleDateString()}</span></li>
            ))}
          </ul>
        ) : <p className="text-quiet">Google Docs you create with a builder are listed here with their links.</p>}
      </Panel>

      <Panel icon={Clock} title="Recently used">
        {recentItems.length ? <div className="grid gap-3">{recentItems.map((it) => <ItemCard key={it.id} item={it} />)}</div>
          : <p className="text-quiet">Items you open show up here. <Link to="/" className="text-royal font-semibold underline">Browse the hub</Link>.</p>}
      </Panel>
    </div>
  )
}
