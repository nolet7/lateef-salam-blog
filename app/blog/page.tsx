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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">
          Blog
        </h1>
        <p className="text-lg text-slate-400">
          Insights on Platform Engineering, SRE, and Cloud Infrastructure
        </p>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedTag === null
                ? 'bg-primary-500 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedTag === tag
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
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
            className="border border-slate-800 rounded-lg p-8 bg-slate-800/30 hover:bg-slate-800/50 transition-colors"
          >
            <Link href={`/blog/${post.slug}`} className="group">
              <h2 className="text-2xl font-bold text-slate-100 mb-3 group-hover:text-primary-400 transition-colors">
                {post.title}
              </h2>
            </Link>

            <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
              <time dateTime={post.date}>{post.date}</time>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>

            <p className="text-slate-300 mb-4 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 bg-slate-700 text-slate-300 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}

        {filteredPosts.length === 0 && (
          <p className="text-center text-slate-400 py-12">
            No posts found with this tag.
          </p>
        )}
      </div>
    </div>
  )
}
