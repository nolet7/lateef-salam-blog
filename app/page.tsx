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

export default async function Home() {
  const settings = await getSettings()
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <section className="py-24 md:py-40 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="max-w-4xl relative">
          <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            <span className="text-sm font-medium text-cyan-400">Platform Engineering & SRE</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            <span className="gradient-text">
              {settings.homepage_title || 'Lateef Salam'}
            </span>
          </h1>

          <p className="text-3xl md:text-4xl font-bold text-slate-200 mb-8 leading-snug">
            {settings.homepage_subtitle || 'Senior SRE & Platform Engineer'}
          </p>

          <p className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed font-light max-w-2xl">
            {settings.homepage_bio || 'I design and operate enterprise-grade cloud infrastructure across Azure and Kubernetes. I write about Platform Engineering, SRE, GitOps, observability, and multi-cloud architecture.'}
          </p>

          <div className="flex items-center gap-3 mb-12 text-sm text-slate-500 font-mono">
            <span className="px-3 py-1 bg-slate-800/50 rounded-md border border-slate-700/50">AZ-104</span>
            <span className="px-3 py-1 bg-slate-800/50 rounded-md border border-slate-700/50">AZ-305</span>
            <span className="px-3 py-1 bg-slate-800/50 rounded-md border border-slate-700/50">CKA</span>
            <span className="px-3 py-1 bg-slate-800/50 rounded-md border border-slate-700/50">Terraform</span>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/blog"
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105"
            >
              Read the Blog
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/projects"
              className="group inline-flex items-center px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white font-semibold rounded-xl border border-slate-700/50 hover:border-slate-600 transition-all duration-300 backdrop-blur-sm hover:scale-105"
            >
              View Projects
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-100">Recent Posts</h2>
            <Link href="/blog" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors flex items-center gap-2">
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
                className="card-hover block group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative p-8 bg-slate-800/30 hover:bg-slate-800/50 border border-slate-700/50 hover:border-slate-600/50 rounded-2xl backdrop-blur-sm transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-cyan-400 transition-colors leading-snug">
                        {post.title}
                      </h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full border border-slate-600/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-slate-500 font-medium">{post.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const recentPosts = [
  {
    title: 'Why Most Enterprise Terraform Setups Are a Governance Timebomb',
    slug: 'terraform-governance-timebomb',
    tags: ['terraform', 'platform-engineering'],
    date: 'March 5, 2026',
  },
  {
    title: 'Building a Zero-Trust Service Mesh: A Threat Modeling Approach',
    slug: 'zero-trust-service-mesh',
    tags: ['kubernetes', 'zero-trust', 'sre'],
    date: 'March 1, 2026',
  },
]
