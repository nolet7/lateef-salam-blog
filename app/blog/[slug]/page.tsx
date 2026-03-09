import { notFound } from 'next/navigation'
import { serialize } from 'next-mdx-remote/serialize'
import { createClient } from '@supabase/supabase-js'
import MDXContent from '@/components/MDXContent'
import Link from 'next/link'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const dynamic = 'force-dynamic'
export const revalidate = 0

type Props = {
  params: Promise<{ slug: string }>
}

async function getPostBySlug(slug: string) {
  const { data, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .maybeSingle()

  if (error || !data) {
    return null
  }

  return {
    slug: data.slug,
    title: data.title,
    date: new Date(data.created_at).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }),
    excerpt: data.excerpt,
    tags: data.tags,
    content: data.content,
    readingTime: `${Math.ceil(data.content.split(' ').length / 200)} min read`
  }
}


export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {}
  }

  return {
    title: `${post.title} | Lateef Salam`,
    description: post.excerpt,
    authors: [{ name: 'Lateef Salam' }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: ['Lateef Salam'],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  }
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const mdxSource = await serialize(post.content)

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Link
        href="/blog"
        className="group inline-flex items-center text-cyan-400 hover:text-cyan-300 mb-12 transition-all font-semibold"
      >
        <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Blog
      </Link>

      <header className="mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
          <span className="gradient-text">{post.title}</span>
        </h1>

        <div className="flex items-center gap-4 text-slate-500 mb-8">
          <time dateTime={post.date} className="font-medium">{post.date}</time>
          <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
          <span className="font-medium">{post.readingTime}</span>
        </div>

        <div className="flex flex-wrap gap-3">
          {post.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-4 py-2 bg-slate-800/50 text-slate-300 text-sm font-semibold rounded-full border border-slate-700/50"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="relative mb-16">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent rounded-3xl pointer-events-none"></div>
        <div className="relative bg-slate-800/20 border border-slate-700/50 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
          <MDXContent source={mdxSource} />
        </div>
      </div>

      <footer className="border-t border-slate-800/50 pt-12">
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-xl font-bold text-slate-200 mb-4">Share this post</h3>
            <div className="flex gap-4">
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://example.com/blog/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 rounded-xl text-slate-400 hover:text-cyan-400 transition-all"
                aria-label="Share on LinkedIn"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://example.com/blog/${slug}`)}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600 rounded-xl text-slate-400 hover:text-cyan-400 transition-all"
                aria-label="Share on X"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          <Link
            href="/blog"
            className="group inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-all font-semibold"
          >
            <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to all posts
          </Link>
        </div>
      </footer>
    </article>
  )
}
