import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { local, session } from './storage.js'
import { supabase, loadSiteContent } from './supabase.js'

const HubContext = createContext(null)

export function HubProvider({ children }) {
  const [favorites, setFavorites] = useState(() => local.get('favorites', []))
  const [recents, setRecents] = useState(() => local.get('recents', []))
  const [docs, setDocs] = useState(() => local.get('docs', []))
  const [code, setCodeState] = useState(() => session.get('code', ''))
  const [previewUnlocked, setPreviewUnlocked] = useState(false)
  const [siteContent, setSiteContent] = useState({})
  const [user, setUser] = useState(null)
  const [recovering, setRecovering] = useState(false)

  useEffect(() => {
    loadSiteContent().then(setSiteContent)
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data } = supabase.auth.onAuthStateChange((event, s) => {
      setUser(s?.user ?? null)
      if (event === 'PASSWORD_RECOVERY') setRecovering(true)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const toggleFavorite = useCallback((id) => {
    setFavorites((list) => {
      const next = list.includes(id) ? list.filter((x) => x !== id) : [id, ...list]
      local.set('favorites', next)
      return next
    })
  }, [])

  const markUsed = useCallback((id) => {
    setRecents((list) => {
      const next = [id, ...list.filter((x) => x !== id)].slice(0, 8)
      local.set('recents', next)
      return next
    })
  }, [])

  const addDoc = useCallback((doc) => {
    setDocs((list) => {
      const next = [doc, ...list].slice(0, 30)
      local.set('docs', next)
      return next
    })
  }, [])

  const setCode = useCallback((value) => {
    session.set('code', value)
    setCodeState(value)
  }, [])

  const value = useMemo(
    () => ({
      favorites, toggleFavorite, recents, markUsed, docs, addDoc,
      code, setCode, previewUnlocked, setPreviewUnlocked,
      siteContent, user, recovering, setRecovering,
    }),
    [favorites, toggleFavorite, recents, markUsed, docs, addDoc, code, setCode, previewUnlocked, siteContent, user, recovering],
  )

  return <HubContext.Provider value={value}>{children}</HubContext.Provider>
}

export const useHub = () => useContext(HubContext)
