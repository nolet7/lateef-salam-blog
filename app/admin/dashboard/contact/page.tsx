'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

interface ContactSettings {
  id: string
  email: string
  phone: string
  response_time: string
  availability: string
  linkedin_url: string
  github_url: string
  twitter_url: string
}

export default function ContactSettingsPage() {
  const [settings, setSettings] = useState<ContactSettings>({
    id: '',
    email: 'nolet7@gmail.com',
    phone: '',
    response_time: 'Usually within 24-48 hours',
    availability: 'Open to collaboration and consulting opportunities',
    linkedin_url: 'https://linkedin.com',
    github_url: 'https://github.com',
    twitter_url: ''
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await fetch('/api/contact-settings')
      if (response.ok) {
        const data = await response.json()
        if (data.settings) {
          setSettings(data.settings)
        }
      }
    } catch (error) {
      console.error('Error fetching contact settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    try {
      const supabase = createClient(supabaseUrl, supabaseAnonKey)
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        window.location.href = '/admin/login'
        return
      }

      const response = await fetch('/api/contact-settings', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      })

      if (response.ok) {
        setMessage({ type: 'success', text: 'Contact settings updated successfully!' })
      } else {
        setMessage({ type: 'error', text: 'Failed to update contact settings. Please try again.' })
      }
    } catch (error) {
      console.error('Error saving contact settings:', error)
      setMessage({ type: 'error', text: 'An error occurred. Please try again.' })
    } finally {
      setSaving(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSettings(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-600">Loading settings...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-black mb-2">Contact Settings</h1>
          <p className="text-gray-600">Manage your contact information displayed on the contact page</p>
        </div>

        {message && (
          <div
            className={`mb-6 p-4 border ${
              message.type === 'success'
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
            style={{ borderRadius: '6px' }}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 p-8" style={{ borderRadius: '8px' }}>
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-black mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={settings.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                  style={{ borderRadius: '6px' }}
                  placeholder="your.email@example.com"
                />
                <p className="mt-1 text-xs text-gray-500">Primary contact email address</p>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-black mb-2">
                  Phone Number
                </label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={settings.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                  style={{ borderRadius: '6px' }}
                  placeholder="+1 (555) 123-4567"
                />
                <p className="mt-1 text-xs text-gray-500">Optional phone number</p>
              </div>
            </div>

            <div>
              <label htmlFor="response_time" className="block text-sm font-semibold text-black mb-2">
                Response Time *
              </label>
              <input
                type="text"
                id="response_time"
                name="response_time"
                value={settings.response_time}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                style={{ borderRadius: '6px' }}
                placeholder="Usually within 24-48 hours"
              />
              <p className="mt-1 text-xs text-gray-500">Expected response time for inquiries</p>
            </div>

            <div>
              <label htmlFor="availability" className="block text-sm font-semibold text-black mb-2">
                Availability *
              </label>
              <textarea
                id="availability"
                name="availability"
                value={settings.availability}
                onChange={handleChange}
                required
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors resize-none"
                style={{ borderRadius: '6px' }}
                placeholder="Open to collaboration and consulting opportunities"
              />
              <p className="mt-1 text-xs text-gray-500">Your availability status or message</p>
            </div>

            <div className="pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-black mb-4">Social Media Links</h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="linkedin_url" className="block text-sm font-semibold text-black mb-2">
                    LinkedIn URL *
                  </label>
                  <input
                    type="url"
                    id="linkedin_url"
                    name="linkedin_url"
                    value={settings.linkedin_url}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                    style={{ borderRadius: '6px' }}
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>

                <div>
                  <label htmlFor="github_url" className="block text-sm font-semibold text-black mb-2">
                    GitHub URL *
                  </label>
                  <input
                    type="url"
                    id="github_url"
                    name="github_url"
                    value={settings.github_url}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                    style={{ borderRadius: '6px' }}
                    placeholder="https://github.com/yourusername"
                  />
                </div>

                <div>
                  <label htmlFor="twitter_url" className="block text-sm font-semibold text-black mb-2">
                    Twitter/X URL
                  </label>
                  <input
                    type="url"
                    id="twitter_url"
                    name="twitter_url"
                    value={settings.twitter_url}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                    style={{ borderRadius: '6px' }}
                    placeholder="https://twitter.com/yourusername"
                  />
                  <p className="mt-1 text-xs text-gray-500">Optional Twitter/X profile</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 bg-black hover:bg-gray-800 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ borderRadius: '6px' }}
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <a
              href="/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:border-black font-medium transition-colors text-center"
              style={{ borderRadius: '6px' }}
            >
              Preview Contact Page
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
