'use client'

import { useState, useEffect } from 'react'

interface ContactSettings {
  email: string
  phone: string
  response_time: string
  availability: string
  linkedin_url: string
  github_url: string
  twitter_url: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [contactSettings, setContactSettings] = useState<ContactSettings>({
    email: 'nolet7@gmail.com',
    phone: '',
    response_time: 'Usually within 24-48 hours',
    availability: 'Open to collaboration and consulting opportunities',
    linkedin_url: 'https://linkedin.com',
    github_url: 'https://github.com',
    twitter_url: ''
  })

  useEffect(() => {
    fetchContactSettings()
  }, [])

  const fetchContactSettings = async () => {
    try {
      const response = await fetch('/api/contact-settings')
      if (response.ok) {
        const data = await response.json()
        if (data.settings) {
          setContactSettings(data.settings)
        }
      }
    } catch (error) {
      console.error('Error fetching contact settings:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
      const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      const functionUrl = `${supabaseUrl}/functions/v1/submit-message`

      const response = await fetch(functionUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${supabaseAnonKey}`,
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.details || data.error || 'Failed to send message')
      }

      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      console.error('Error sending message:', error)
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Failed to send message. Please try again.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-black tracking-tight">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Have a question, project idea, or just want to connect? Drop me a message and I'll get back to you soon.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-black mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                  style={{ borderRadius: '6px' }}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-black mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                  style={{ borderRadius: '6px' }}
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-black mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors"
                  style={{ borderRadius: '6px' }}
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-black mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-colors resize-none"
                  style={{ borderRadius: '6px' }}
                  placeholder="Your message..."
                />
              </div>

              {status === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-800 text-sm" style={{ borderRadius: '6px' }}>
                  Thank you for your message! I'll get back to you soon.
                </div>
              )}

              {status === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm" style={{ borderRadius: '6px' }}>
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full px-6 py-3 bg-black hover:bg-gray-800 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ borderRadius: '6px' }}
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-gray-50 border border-gray-200 p-8" style={{ borderRadius: '8px' }}>
              <h2 className="text-xl font-bold text-black mb-4">Contact Information</h2>
              <div className="space-y-4 text-gray-600">
                <div>
                  <div className="text-sm font-semibold text-black mb-1">Email</div>
                  <a href={`mailto:${contactSettings.email}`} className="text-gray-600 hover:text-black transition-colors">
                    {contactSettings.email}
                  </a>
                </div>
                {contactSettings.phone && (
                  <div>
                    <div className="text-sm font-semibold text-black mb-1">Phone</div>
                    <a href={`tel:${contactSettings.phone}`} className="text-gray-600 hover:text-black transition-colors">
                      {contactSettings.phone}
                    </a>
                  </div>
                )}
                <div>
                  <div className="text-sm font-semibold text-black mb-1">Response Time</div>
                  <p className="text-sm">{contactSettings.response_time}</p>
                </div>
                {contactSettings.availability && (
                  <div>
                    <div className="text-sm font-semibold text-black mb-1">Availability</div>
                    <p className="text-sm">{contactSettings.availability}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 p-8" style={{ borderRadius: '8px' }}>
              <h2 className="text-xl font-bold text-black mb-4">Connect</h2>
              <div className="flex gap-4">
                {contactSettings.linkedin_url && (
                  <a
                    href={contactSettings.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white hover:bg-black hover:text-white border border-gray-200 hover:border-black transition-all"
                    style={{ borderRadius: '6px' }}
                    aria-label="LinkedIn"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                )}
                {contactSettings.github_url && (
                  <a
                    href={contactSettings.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white hover:bg-black hover:text-white border border-gray-200 hover:border-black transition-all"
                    style={{ borderRadius: '6px' }}
                    aria-label="GitHub"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                )}
                {contactSettings.twitter_url && (
                  <a
                    href={contactSettings.twitter_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white hover:bg-black hover:text-white border border-gray-200 hover:border-black transition-all"
                    style={{ borderRadius: '6px' }}
                    aria-label="Twitter/X"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 p-8" style={{ borderRadius: '8px' }}>
              <h2 className="text-xl font-bold text-black mb-4">What to Expect</h2>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-black flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{contactSettings.response_time}</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-black flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Professional and detailed replies</span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-black flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{contactSettings.availability}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
