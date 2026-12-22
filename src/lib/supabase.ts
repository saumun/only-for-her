// src/lib/supabase.ts
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseEnabled: boolean = Boolean(URL && KEY);

export const supabase: SupabaseClient | null = isSupabaseEnabled
  ? createClient(URL!, KEY!)
  : null;