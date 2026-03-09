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
    <article className="max-w-[680px] mx-auto px-4 py-16">
      <Link
        href="/blog"
        className="inline-flex items-center text-gray-600 hover:text-black mb-8 transition-colors font-medium"
        style={{ fontSize: '14px' }}
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Blog
      </Link>

      <header className="mb-12">
        <h1 className="text-3xl font-bold mb-4 leading-tight text-black" style={{ fontSize: '32px', lineHeight: '1.2' }}>
          {post.title}
        </h1>

        <div className="flex items-center gap-3 mb-6" style={{ fontSize: '14px', color: '#999999' }}>
          <time dateTime={post.date}>{post.date}</time>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag: string) => (
            <span
              key={tag}
              className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs font-medium"
              style={{ borderRadius: '4px' }}
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      <div className="prose-custom">
        <MDXContent source={mdxSource} />
      </div>

      <footer className="border-t border-gray-200 pt-12 mt-16">
        <div className="flex flex-col gap-8">
          <div>
            <h3 className="text-base font-bold text-black mb-4">Share this post</h3>
            <div className="flex gap-3">
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://example.com/blog/${slug}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white hover:bg-gray-50 border border-gray-200 hover:border-black text-gray-600 hover:text-black transition-all"
                style={{ borderRadius: '6px' }}
                aria-label="Share on LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://example.com/blog/${slug}`)}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-white hover:bg-gray-50 border border-gray-200 hover:border-black text-gray-600 hover:text-black transition-all"
                style={{ borderRadius: '6px' }}
                aria-label="Share on X"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center text-gray-600 hover:text-black transition-colors font-medium"
            style={{ fontSize: '14px' }}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to all posts
          </Link>
        </div>
      </footer>
    </article>
  )
}
