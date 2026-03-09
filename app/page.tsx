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
      <section className="py-20 md:py-32">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-slate-100">
            {settings.homepage_title || 'Lateef Salam'}
          </h1>

          <p className="text-2xl md:text-3xl font-semibold text-primary-400 mb-8">
            {settings.homepage_subtitle || 'Senior SRE & Platform Engineer'}
          </p>

          <p className="text-xl md:text-2xl text-slate-400 mb-6 font-mono">
            {settings.homepage_description || 'Building resilient infrastructure at scale | AZ-104 | AZ-305 | CKA | Terraform | Prometheus'}
          </p>

          <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-3xl leading-relaxed">
            {settings.homepage_bio || 'I design and operate enterprise-grade cloud infrastructure across Azure and Kubernetes. I write about Platform Engineering, SRE, GitOps, observability, and multi-cloud architecture.'}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors"
            >
              Read the Blog
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-lg border border-slate-700 transition-colors"
            >
              View Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 border-t border-slate-800">
        <h2 className="text-2xl font-bold text-slate-200 mb-8">Recent Posts</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block p-6 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors group"
            >
              <h3 className="text-xl font-semibold text-slate-100 mb-2 group-hover:text-primary-400 transition-colors">
                {post.title}
              </h3>
              <div className="flex flex-wrap gap-2 mb-3">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 bg-slate-700 text-slate-300 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-400">{post.date}</p>
            </Link>
          ))}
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
