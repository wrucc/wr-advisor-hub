import { useState } from 'react'
import { Lock, Loader2 } from 'lucide-react'
import { useHub } from '../lib/HubContext.jsx'
import { formsOn } from '../lib/env.js'
import { callScript } from '../lib/appsScript.js'
import { site } from '../content/site.js'

// Asks for the regional access code before showing a gated section.
// The code is checked by the Apps Script, never stored in this website's code.
export default function Gate({ children }) {
  const { code, setCode, previewUnlocked, setPreviewUnlocked } = useHub()
  const [entry, setEntry] = useState('')
  const [state, setState] = useState({ status: 'idle' })

  if (code || previewUnlocked) return children

  const check = async (e) => {
    e.preventDefault()
    setState({ status: 'checking' })
    try {
      const res = await callScript({ kind: 'check-code', code: entry.trim() })
      if (res.ok) setCode(entry.trim())
      else setState({ status: 'error', message: `That code did not work. ${site.gateHelp}` })
    } catch {
      setState({ status: 'error', message: 'Could not reach the region right now. Try again in a minute.' })
    }
  }

  return (
    <div className="card p-6 max-w-md mx-auto text-center">
      <span className="grid place-items-center w-12 h-12 rounded-full bg-gold-soft text-navy mx-auto"><Lock size={22} aria-hidden="true" /></span>
      <h2 className="font-bold text-navy text-lg mt-3">Access code needed</h2>
      <p className="text-quiet mt-1">{site.gateText}</p>
      {formsOn ? (
        <form onSubmit={check} className="mt-4 space-y-3 text-left">
          <label htmlFor="access-code" className="block font-semibold text-navy">Access code</label>
          <input id="access-code" className="field" value={entry} onChange={(e) => setEntry(e.target.value)} autoComplete="off" required />
          {state.status === 'error' && <p role="alert" className="text-bad font-semibold text-sm">{state.message}</p>}
          <button className="btn btn-primary w-full" disabled={state.status === 'checking'}>
            {state.status === 'checking' && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
            Unlock
          </button>
        </form>
      ) : (
        <>
          <p className="text-sm text-quiet mt-3">The access code check is not connected yet, so this preview lets you look inside.</p>
          <button className="btn btn-gold mt-4" onClick={() => setPreviewUnlocked(true)}>Preview without a code</button>
        </>
      )}
    </div>
  )
}
