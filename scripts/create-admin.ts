import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createAdmin() {
  console.log('Creating admin user...');

  const { data, error } = await supabase.auth.signUp({
    email: 'nolet7@gmail.com',
    password: 'Hamidah@24',
    options: {
      emailRedirectTo: undefined,
    },
  });

  if (error) {
    console.error('Error creating admin:', error.message);
    return;
  }

  if (data.user) {
    console.log('Admin user created successfully!');
    console.log('User ID:', data.user.id);
    console.log('Email:', data.user.email);
  }
}

createAdmin();
