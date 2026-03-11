import Link from 'next/link'
import { createClient } from '@/lib/supabase'

async function getSettings() {
  const supabase = createClient()
  const { data } = await supabase.from('site_settings').select('*')

  const settings: Record<string, string> = {}
  data?.forEach((setting) => {
    settings[setting.key] = setting.value
  })

  return settings
}

async function getRecentPosts() {
  const supabase = createClient()
  const { data: posts } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(2)

  return posts || []
}

export default async function Home() {
  const settings = await getSettings()
  const recentPosts = await getRecentPosts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="py-24 md:py-32">
        <div className="max-w-4xl">
          <div className="mb-8">
            <span className="text-sm font-medium text-gray-600">Platform Engineering & SRE</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-black">
            {settings.homepage_title || 'Lateef Salam'}
          </h1>

          <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl">
            {settings.homepage_bio || 'I design and operate enterprise-grade cloud infrastructure across Azure and Kubernetes. I write about Platform Engineering, SRE, GitOps, observability, and multi-cloud architecture.'}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center px-6 py-3 bg-black hover:bg-gray-800 text-white font-medium transition-colors"
              style={{ borderRadius: '6px' }}
            >
              Read the Blog
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center px-6 py-3 bg-white hover:bg-gray-50 text-black font-medium border border-gray-200 transition-colors"
              style={{ borderRadius: '6px' }}
            >
              View Projects
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {recentPosts.length > 0 && (
        <section className="py-20 border-t border-gray-200">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-bold text-black">Recent Posts</h2>
            <Link href="/blog" className="text-black hover:opacity-70 font-medium transition-opacity flex items-center gap-2 text-sm">
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="block group"
              >
                <div className="p-6 bg-white border border-gray-200 hover:border-black transition-colors" style={{ borderRadius: '6px' }}>
                  <h3 className="text-lg font-bold text-black mb-3 leading-tight">
                    {post.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags?.map((tag: string) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 bg-gray-100 text-gray-700"
                        style={{ borderRadius: '4px' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600">
                    {new Date(post.published_at).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
