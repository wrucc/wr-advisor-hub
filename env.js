// Connection settings come from the .env file (on your computer) or GitHub variables (when published).
export const env = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || '',
  supabaseKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  scriptUrl: import.meta.env.VITE_APPS_SCRIPT_URL || '',
  preview: import.meta.env.MODE === 'single',
}

export const accountsOn = Boolean(env.supabaseUrl && env.supabaseKey)
export const formsOn = Boolean(env.scriptUrl)
