'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

type Post = {
  slug: string
  title: string
  date: string
  excerpt: string
  tags: string[]
  readingTime: string
}

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [allTags, setAllTags] = useState<string[]>([])

  useEffect(() => {
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data.posts)
        const tags = new Set<string>()
        data.posts.forEach((post: Post) => {
          post.tags.forEach((tag: string) => tags.add(tag))
        })
        setAllTags(Array.from(tags).sort())
      })
  }, [])

  const filteredPosts = selectedTag
    ? posts.filter(post => post.tags.includes(selectedTag))
    : posts

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-16 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none"></div>
        <div className="relative max-w-3xl">
          <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
            <span className="text-sm font-medium text-cyan-400">Technical Writing</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-xl text-slate-400 font-light leading-relaxed">
            Insights on Platform Engineering, SRE, and Cloud Infrastructure
          </p>
        </div>
      </div>

      <div className="mb-12">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              selectedTag === null
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
                : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600'
            }`}
          >
            All Posts
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                selectedTag === tag
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 border border-slate-700/50 hover:border-slate-600'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-8">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="card-hover group relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative p-8 md:p-10 bg-slate-800/30 border border-slate-700/50 hover:border-slate-600/50 rounded-2xl backdrop-blur-sm transition-all">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h2 className="text-2xl md:text-3xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors leading-tight">
                    {post.title}
                  </h2>
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                  <time dateTime={post.date} className="font-medium">{post.date}</time>
                  <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                  <span className="font-medium">{post.readingTime}</span>
                </div>

                <p className="text-slate-300 mb-6 leading-relaxed text-lg">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-3 py-1.5 bg-slate-700/50 text-slate-300 rounded-full border border-slate-600/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </article>
        ))}

        {filteredPosts.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800/50 rounded-full mb-4">
              <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-slate-400 text-lg">No posts found with this tag</p>
          </div>
        )}
      </div>
    </div>
  )
}
