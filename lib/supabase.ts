import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://gfcqiiipxwlecewmkqtt.supabase.co";
const supabasePublishableKey = "sb_publishable_O2m0XwVKUCLBsTanEF3hHg_b3KR-q1Z";

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})