import { createClient } from '@supabase/supabase-js'
import { env, accountsOn } from './env.js'

export const supabase = accountsOn ? createClient(env.supabaseUrl, env.supabaseKey) : null

const myHub = () => `${window.location.origin}${import.meta.env.BASE_URL}my-hub`

export async function signUp(email, password) {
  return supabase.auth.signUp({ email, password, options: { emailRedirectTo: myHub() } })
}

export async function signIn(email, password) {
  return supabase.auth.signInWithPassword({ email, password })
}

export async function resetPassword(email) {
  return supabase.auth.resetPasswordForEmail(email, { redirectTo: myHub() })
}

export async function setNewPassword(password) {
  return supabase.auth.updateUser({ password })
}

export async function signOut() {
  return supabase.auth.signOut()
}

export async function loadProfile(userId) {
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
  return data
}

export async function saveProfile(userId, fields) {
  return supabase
    .from('profiles')
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq('id', userId)
}

// Editable text kept in the site_content table (announcements, dates, rotating links).
export async function loadSiteContent() {
  if (!supabase) return {}
  try {
    const { data, error } = await supabase.from('site_content').select('key, value')
    if (error || !data) return {}
    return Object.fromEntries(data.map((row) => [row.key, row.value]))
  } catch {
    return {}
  }
}
