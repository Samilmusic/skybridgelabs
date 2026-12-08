import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** Browser client using only the public anon key. All authorization is enforced by Row Level Security. */
export const supabase: SupabaseClient | null =
  url && anon && typeof window !== 'undefined'
    ? createClient(url, anon, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' } })
    : null

export const portalConfigured = Boolean(url && anon)
