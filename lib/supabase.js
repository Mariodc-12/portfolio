import { createClient } from '@supabase/supabase-js'

export const getSupabase = () => {
    // These match the keys we will put in Netlify
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY

    // Returns null during build time instead of crashing
    if (!url || !key) {
        return null 
    }

    return createClient(url, key)
}