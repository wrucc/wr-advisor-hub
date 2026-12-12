import { env } from './env.js'

// Plain-text body keeps the browser from sending a preflight check that Apps Script cannot answer.
export async function callScript(payload) {
  const res = await fetch(env.scriptUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ hp: '', ...payload }),
  })
  if (!res.ok) throw new Error(`The region's form service answered ${res.status}.`)
  return res.json()
}

export const fileToPayload = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () =>
      resolve({ name: file.name, type: file.type || 'application/octet-stream', data: String(reader.result).split(',')[1] })
    reader.onerror = () => reject(new Error(`Could not read ${file.name}.`))
    reader.readAsDataURL(file)
  })

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

// Turns builder answers into simple HTML that Google Docs converts cleanly.
export function answersToHtml(title, fields, values) {
  const parts = [`<h1>${esc(title)}</h1>`, `<p><em>Created ${esc(new Date().toLocaleDateString())}</em></p>`]
  for (const f of fields) {
    if (f.type === 'file' || f.type === 'heading') {
      if (f.type === 'heading') parts.push(`<h2>${esc(f.label)}</h2>`)
      continue
    }
    const v = values[f.name]
    const shown = Array.isArray(v) ? v.join(', ') : v === true ? 'Yes' : v === false ? 'No' : v
    parts.push(`<h3>${esc(f.label)}</h3>`)
    parts.push(
      String(shown || '—')
        .split(/\n+/)
        .map((line) => `<p>${esc(line)}</p>`)
        .join(''),
    )
  }
  return parts.join('\n')
}
