import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? "";

const authStub = {
  getSession: async () => ({ data: { session: null }, error: null }),
  onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
  signInWithOAuth: async () => ({ data: null, error: new Error("Supabase auth is not configured") }),
  signInWithOtp: async () => ({ data: null, error: new Error("Supabase auth is not configured") }),
  signOut: async () => ({ data: null, error: new Error("Supabase auth is not configured") }),
};

let supabaseClient: ReturnType<typeof createClient> | { auth: typeof authStub };

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.",
  );
  supabaseClient = { auth: authStub } as any;
} else {
  supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      detectSessionInUrl: true,
    },
  });
}

export const supabase = supabaseClient;
