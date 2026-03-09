import { createClient as createSupabaseClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

let clientInstance: SupabaseClient | null = null;

export function createClient() {
  if (typeof window !== 'undefined' && clientInstance) {
    return clientInstance;
  }

  const client = createSupabaseClient(supabaseUrl, supabaseAnonKey);

  if (typeof window !== 'undefined') {
    clientInstance = client;
  }

  return client;
}

export const supabase = createClient();

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  published: boolean;
  created_at: string;
  updated_at: string;
  author_id: string;
};
