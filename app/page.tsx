'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

type Post = {
  slug: string
  title: string
  published_at: string
  excerpt: string
  tags: string[]
  reading_time: string
}

export default function Home() {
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
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-3 text-black">
          Platform Engineering & SRE
        </h1>
        <p className="text-base text-gray-600 leading-relaxed">
          Insights on Platform Engineering, SRE, and Cloud Infrastructure
        </p>
      </div>

      <div className="mb-12">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              selectedTag === null
                ? 'bg-black text-white'
                : 'bg-white text-black border border-gray-200 hover:border-black'
            }`}
            style={{ borderRadius: '6px' }}
          >
            All Posts
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                selectedTag === tag
                  ? 'bg-black text-white'
                  : 'bg-white text-black border border-gray-200 hover:border-black'
              }`}
              style={{ borderRadius: '6px' }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="group"
          >
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="p-6 md:p-8 bg-white border border-gray-200 hover:border-black transition-colors" style={{ borderRadius: '6px' }}>
                <h2 className="text-2xl font-bold text-black mb-3 leading-tight">
                  {post.title}
                </h2>

                <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
                  <time dateTime={post.published_at}>
                    {new Date(post.published_at).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </time>
                  <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                  <span>{post.reading_time}</span>
                </div>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-2.5 py-1 bg-gray-100 text-gray-700"
                      style={{ borderRadius: '4px' }}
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
            <p className="text-gray-600 text-base">No posts found with this tag</p>
          </div>
        )}
      </div>
    </div>
  )
}
