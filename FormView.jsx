import { useMemo, useRef, useState } from 'react'
import { CheckCircle2, FileText, Loader2, Paperclip, Send, Trash2 } from 'lucide-react'
import { local } from '../lib/storage.js'
import { formsOn } from '../lib/env.js'
import { callScript, fileToPayload, answersToHtml } from '../lib/appsScript.js'
import { useHub } from '../lib/HubContext.jsx'
import { site } from '../content/site.js'
import Inline from './Inline.jsx'

const MB = 1024 * 1024

function Field({ f, value, onChange, files, setFiles }) {
  const id = `f-${f.name}`
  const label = (
    <label htmlFor={id} className="block font-semibold text-navy mb-1.5">
      {f.label}
      {f.required && <span className="text-bad" aria-hidden="true"> *</span>}
      {f.required && <span className="sr-only"> (required)</span>}
    </label>
  )
  const help = f.help && <p className="text-sm text-quiet mt-1"><Inline text={f.help} /></p>

  if (f.type === 'heading') return <h3 className="text-base font-bold text-royal pt-3 border-t border-line">{f.label}</h3>

  if (f.type === 'textarea')
    return <div>{label}<textarea id={id} rows={f.rows || 4} className="field" value={value || ''} onChange={(e) => onChange(e.target.value)} required={f.required} />{help}</div>

  if (f.type === 'select')
    return (
      <div>
        {label}
        <select id={id} className="field" value={value || ''} onChange={(e) => onChange(e.target.value)} required={f.required}>
          <option value="">Pick one</option>
          {f.options.map((o) => <option key={o}>{o}</option>)}
        </select>
        {help}
      </div>
    )

  if (f.type === 'multiselect')
    return (
      <fieldset>
        <legend className="block font-semibold text-navy mb-1.5">{f.label}</legend>
        <div className="grid sm:grid-cols-2 gap-1">
          {f.options.map((o) => {
            const list = value || []
            return (
              <label key={o} className="flex items-center gap-2.5 py-1">
                <input type="checkbox" className="w-5 h-5 accent-royal" checked={list.includes(o)} onChange={() => onChange(list.includes(o) ? list.filter((x) => x !== o) : [...list, o])} />
                {o}
              </label>
            )
          })}
        </div>
        {help}
      </fieldset>
    )

  if (f.type === 'checkbox')
    return (
      <div>
        <label className="flex items-start gap-3">
          <input id={id} type="checkbox" className="mt-1 w-5 h-5 accent-royal shrink-0" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} required={f.required} />
          <span><Inline text={f.label} />{f.required && <span className="text-bad" aria-hidden="true"> *</span>}</span>
        </label>
        {help}
      </div>
    )

  if (f.type === 'file') {
    const max = f.maxFiles || 5
    const maxMb = f.maxMb || 5
    return (
      <div>
        {label}
        <label htmlFor={id} className="btn btn-ghost cursor-pointer"><Paperclip size={18} aria-hidden="true" />Choose files</label>
        <input
          id={id}
          type="file"
          multiple
          accept={f.accept}
          className="sr-only"
          onChange={(e) => {
            const picked = Array.from(e.target.files || [])
            setFiles((cur) => [...cur, ...picked].slice(0, max))
            e.target.value = ''
          }}
        />
        <p className="text-sm text-quiet mt-1">Up to {max} files, {maxMb} MB each.{f.help ? ` ${f.help}` : ''}</p>
        {files.length > 0 && (
          <ul className="mt-2 space-y-1">
            {files.map((file, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">
                <FileText size={16} className="text-royal shrink-0" aria-hidden="true" />
                <span className={`truncate ${file.size > maxMb * MB ? 'text-bad font-semibold' : ''}`}>
                  {file.name} ({(file.size / MB).toFixed(1)} MB{file.size > maxMb * MB ? ', too large' : ''})
                </span>
                <button type="button" className="ml-auto text-bad" onClick={() => setFiles((cur) => cur.filter((_, j) => j !== i))} aria-label={`Remove ${file.name}`}>
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div>
      {label}
      <input id={id} type={f.type || 'text'} className="field" value={value || ''} onChange={(e) => onChange(e.target.value)} required={f.required} autoComplete={f.autocomplete} />
      {help}
    </div>
  )
}

export default function FormView({ item, gated }) {
  const { code, addDoc, user } = useHub()
  const draftKey = `draft:${item.id}`
  const initial = useMemo(() => local.get(draftKey, {}), [draftKey])
  const [values, setValues] = useState(() => ({ email: user?.email || '', ...initial }))
  const [files, setFiles] = useState([])
  const [state, setState] = useState({ status: 'idle' })
  const hp = useRef(null)
  const fileField = item.fields.find((f) => f.type === 'file')

  const setValue = (name, v) => {
    setValues((cur) => {
      const next = { ...cur, [name]: v }
      local.set(draftKey, next)
      return next
    })
  }

  const clearDraft = () => {
    local.remove(draftKey)
    setValues({ email: user?.email || '' })
    setFiles([])
    setState({ status: 'idle' })
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!formsOn) {
      setState({ status: 'error', message: 'Sending is not connected yet. Your answers are saved on this device as a draft.' })
      return
    }
    if (fileField && files.some((f) => f.size > (fileField.maxMb || 5) * MB)) {
      setState({ status: 'error', message: 'Remove the files marked too large, then try again.' })
      return
    }
    setState({ status: 'sending' })
    try {
      let res
      if (item.makeDoc) {
        const title = `${item.makeDoc.title}${values[item.makeDoc.nameFrom] ? ` – ${values[item.makeDoc.nameFrom]}` : ''}`
        res = await callScript({ kind: 'make-doc', title, html: answersToHtml(title, item.fields, values), email: values.email, code: gated ? code : '', hp: hp.current?.value || '' })
        if (res.ok) addDoc({ title, url: res.url, date: new Date().toISOString() })
      } else {
        const payloadFiles = await Promise.all(files.map(fileToPayload))
        res = await callScript({ kind: item.kind, form: item.title, hub: site.id, code: gated ? code : '', fields: values, files: payloadFiles, hp: hp.current?.value || '' })
      }
      if (!res.ok) throw new Error(res.error || 'The form was not accepted.')
      local.remove(draftKey)
      setFiles([])
      setState({ status: 'sent', url: res.url })
    } catch (err) {
      setState({ status: 'error', message: `${err.message} Your answers are still saved here as a draft.` })
    }
  }

  if (state.status === 'sent')
    return (
      <div className="card p-6 text-center">
        <CheckCircle2 size={40} className="mx-auto text-good" aria-hidden="true" />
        <p className="font-bold text-navy text-lg mt-2">{item.makeDoc ? 'Your Google Doc is ready.' : 'Sent to the region.'}</p>
        {state.url && (
          <a href={state.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4">Open your Google Doc</a>
        )}
        <p className="text-sm text-quiet mt-3">{item.makeDoc ? 'It is also listed in My Hub under Your Google Docs.' : item.afterSend || 'You will hear back from the region by email.'}</p>
        <button className="btn btn-ghost mt-4" onClick={clearDraft}>Start a new one</button>
      </div>
    )

  return (
    <form onSubmit={submit} className="card p-5 space-y-5" noValidate={false}>
      {item.fields.map((f) => (
        <Field key={f.name || f.label} f={f} value={values[f.name]} onChange={(v) => setValue(f.name, v)} files={files} setFiles={setFiles} />
      ))}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>Leave this empty<input ref={hp} tabIndex={-1} autoComplete="off" /></label>
      </div>
      {state.status === 'error' && <p role="alert" className="text-bad font-semibold">{state.message}</p>}
      <div className="flex flex-wrap gap-3 pt-1">
        <button className="btn btn-primary" disabled={state.status === 'sending'}>
          {state.status === 'sending' ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
          {state.status === 'sending' ? 'Sending…' : item.makeDoc ? 'Create my Google Doc' : 'Submit'}
        </button>
        <button type="button" className="btn btn-ghost" onClick={clearDraft}>Clear form</button>
      </div>
      <p className="text-xs text-quiet">Your answers save on this device as you type, until you submit or clear the form.</p>
    </form>
  )
}
