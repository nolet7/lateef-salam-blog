import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function GET() {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('published', true)
    .order('published_at', { ascending: false })

  if (error) {
    return NextResponse.json({ posts: [], error: error.message }, { status: 500 })
  }

  const posts = (data || []).map(post => ({
    slug: post.slug,
    title: post.title,
    date: new Date(post.published_at || post.created_at).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    excerpt: post.excerpt,
    tags: post.tags,
    readingTime: `${Math.ceil(post.content.split(' ').length / 200)} min read`
  }))

  return NextResponse.json({ posts })
}
