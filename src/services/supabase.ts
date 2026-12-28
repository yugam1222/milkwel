import { createClient } from '@supabase/supabase-js';

// Fail fast if required environment variables are missing
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl) {
  throw new Error('EXPO_PUBLIC_SUPABASE_URL is not set. Please add it to your .env file.');
}

if (!supabaseAnonKey) {
  throw new Error('EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY is not set. Please add it to your .env file.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Role = 'farmer' | 'employee' | 'engineer';

export interface Profile {
  id: string;
  role: Role;
  name: string | null;
  farm_id: string | null;
  language: string | null;
  created_at: string;
}

export default supabase;
