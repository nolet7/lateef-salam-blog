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
    date: new Date(data.published_at || data.created_at).toLocaleDateString('en-US', {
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
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          <aside className="hidden lg:block lg:col-span-2">
            <div className="sticky top-24">
              <Link
                href="/blog"
                className="inline-flex items-center text-gray-600 hover:text-black transition-colors font-medium text-sm"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </Link>
            </div>
          </aside>

          <article className="lg:col-span-7">
            <Link
              href="/blog"
              className="lg:hidden inline-flex items-center text-gray-600 hover:text-black mb-8 transition-colors font-medium text-sm"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </Link>

            <header className="mb-12 pb-8 border-b border-gray-100">
              <div className="flex flex-wrap gap-2 mb-6">
                {post.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-50 text-gray-700 text-xs font-medium uppercase tracking-wider border border-gray-200"
                    style={{ borderRadius: '3px', letterSpacing: '0.05em' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight text-black tracking-tight">
                {post.title}
              </h1>

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-black flex items-center justify-center text-white font-semibold text-sm" style={{ borderRadius: '50%' }}>
                    L
                  </div>
                  <span className="font-medium text-gray-900">Lateef Salam</span>
                </div>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <time dateTime={post.date} className="font-medium">{post.date}</time>
                <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                <span className="font-medium">{post.readingTime}</span>
              </div>
            </header>

            <div className="prose-custom-expanded">
              <MDXContent source={mdxSource} />
            </div>

            <footer className="border-t border-gray-100 pt-12 mt-16">
              <div className="flex flex-col gap-8">
                <div className="bg-gray-50 border border-gray-200 p-8" style={{ borderRadius: '8px' }}>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-black flex items-center justify-center text-white font-bold text-2xl flex-shrink-0" style={{ borderRadius: '50%' }}>
                      L
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-black mb-2">Lateef Salam</h3>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        Platform Engineer and SRE focused on building resilient, automated cloud infrastructure at scale.
                      </p>
                      <div className="flex gap-3">
                        <a
                          href="https://linkedin.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-black transition-colors"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                          </svg>
                        </a>
                        <a
                          href="https://github.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-black transition-colors"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-black mb-4 uppercase tracking-wider" style={{ letterSpacing: '0.05em' }}>
                    Share this post
                  </h3>
                  <div className="flex gap-3">
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://example.com/blog/${slug}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 hover:border-black text-gray-700 hover:text-black transition-all text-sm font-medium"
                      style={{ borderRadius: '6px' }}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                      LinkedIn
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://example.com/blog/${slug}`)}&text=${encodeURIComponent(post.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-gray-50 border border-gray-200 hover:border-black text-gray-700 hover:text-black transition-all text-sm font-medium"
                      style={{ borderRadius: '6px' }}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                      X
                    </a>
                  </div>
                </div>
              </div>
            </footer>
          </article>

          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24">
              <div className="bg-gray-50 border border-gray-200 p-6" style={{ borderRadius: '8px' }}>
                <h3 className="text-xs font-bold text-black mb-4 uppercase tracking-wider" style={{ letterSpacing: '0.05em' }}>
                  Post Details
                </h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <div className="text-gray-500 text-xs mb-1 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Published</div>
                    <div className="text-gray-900 font-medium">{post.date}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs mb-1 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Reading Time</div>
                    <div className="text-gray-900 font-medium">{post.readingTime}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs mb-2 uppercase tracking-wide" style={{ letterSpacing: '0.05em' }}>Topics</div>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-white text-gray-700 text-xs font-medium border border-gray-200"
                          style={{ borderRadius: '3px' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-6 bg-white border border-gray-200" style={{ borderRadius: '8px' }}>
                <h3 className="text-xs font-bold text-black mb-3 uppercase tracking-wider" style={{ letterSpacing: '0.05em' }}>
                  More Posts
                </h3>
                <Link
                  href="/blog"
                  className="text-sm text-gray-600 hover:text-black transition-colors font-medium flex items-center gap-2"
                >
                  View all posts
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
