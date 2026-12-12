import { site } from '../content/site.js'

// Index the hub's content once so pages can look items up by id.
export const sections = site.sections
export const itemById = {}
export const sectionOfItem = {}

for (const section of site.sections) {
  for (const item of section.items) {
    if (itemById[item.id]) console.warn(`Duplicate item id "${item.id}" in site.js`)
    itemById[item.id] = item
    sectionOfItem[item.id] = section
  }
}

export const sectionById = Object.fromEntries(site.sections.map((s) => [s.id, s]))

export const isGated = (item) => Boolean(item.gated || sectionOfItem[item.id]?.gated)

// Plain text of an item, for search.
export function itemText(item) {
  const bits = [item.title, item.summary, item.platform, item.intro]
  for (const b of item.blocks || []) {
    bits.push(b.text, b.title)
    for (const i of b.items || []) bits.push(typeof i === 'string' ? i : [i.label, i.note, i.text].join(' '))
    for (const r of b.rows || []) bits.push(r.join(' '))
  }
  for (const r of item.rows || []) bits.push(Object.values(r).join(' '))
  for (const f of item.fields || []) bits.push(f.label)
  return bits.filter(Boolean).join(' ').toLowerCase()
}

export function search(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return []
  return Object.values(itemById)
    .map((item) => {
      const text = itemText(item)
      const title = item.title.toLowerCase()
      if (!words.every((w) => text.includes(w))) return null
      const score = words.reduce((s, w) => s + (title.includes(w) ? 3 : 1), 0)
      return { item, score }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.item)
}
