'use client'

import { useState, useEffect } from 'react'

const designPresets = [
  {
    name: 'Cyan Tech',
    id: 'cyan-tech',
    description: 'Modern cyan and blue - Current default',
    preview: 'from-cyan-500 to-blue-500',
    theme: {
      theme_name: 'cyan-tech',
      primary_color: '#06b6d4',
      secondary_color: '#3b82f6',
      background_style: 'gradient',
      card_style: 'glassmorphism',
      font_family: 'inter',
      animation_level: 'subtle',
      custom_css: ''
    }
  },
  {
    name: 'Emerald Professional',
    id: 'emerald-pro',
    description: 'Clean professional green design',
    preview: 'from-emerald-500 to-green-600',
    theme: {
      theme_name: 'emerald-pro',
      primary_color: '#10b981',
      secondary_color: '#059669',
      background_style: 'mesh',
      card_style: 'modern',
      font_family: 'inter',
      animation_level: 'subtle',
      custom_css: ''
    }
  },
  {
    name: 'Purple Dream',
    id: 'purple-dream',
    description: 'Bold and creative purple',
    preview: 'from-purple-500 to-violet-600',
    theme: {
      theme_name: 'purple-dream',
      primary_color: '#a855f7',
      secondary_color: '#8b5cf6',
      background_style: 'mesh',
      card_style: 'glassmorphism',
      font_family: 'space-grotesk',
      animation_level: 'full',
      custom_css: ''
    }
  },
  {
    name: 'Orange Energy',
    id: 'orange-energy',
    description: 'Vibrant and energetic orange',
    preview: 'from-orange-500 to-orange-600',
    theme: {
      theme_name: 'orange-energy',
      primary_color: '#f97316',
      secondary_color: '#ea580c',
      background_style: 'gradient',
      card_style: 'modern',
      font_family: 'inter',
      animation_level: 'full',
      custom_css: ''
    }
  },
  {
    name: 'Rose Elegant',
    id: 'rose-gold',
    description: 'Elegant rose and pink tones',
    preview: 'from-rose-500 to-pink-500',
    theme: {
      theme_name: 'rose-gold',
      primary_color: '#f43f5e',
      secondary_color: '#ec4899',
      background_style: 'mesh',
      card_style: 'glassmorphism',
      font_family: 'ibm-plex',
      animation_level: 'subtle',
      custom_css: ''
    }
  },
  {
    name: 'Midnight Blue',
    id: 'midnight-blue',
    description: 'Deep corporate blue',
    preview: 'from-blue-600 to-blue-800',
    theme: {
      theme_name: 'midnight-blue',
      primary_color: '#3b82f6',
      secondary_color: '#1e40af',
      background_style: 'solid',
      card_style: 'modern',
      font_family: 'ibm-plex',
      animation_level: 'none',
      custom_css: ''
    }
  },
  {
    name: 'Minimalist Gray',
    id: 'neutral-dark',
    description: 'Clean minimalist design',
    preview: 'from-slate-500 to-slate-600',
    theme: {
      theme_name: 'neutral-dark',
      primary_color: '#64748b',
      secondary_color: '#475569',
      background_style: 'solid',
      card_style: 'minimal',
      font_family: 'inter',
      animation_level: 'none',
      custom_css: ''
    }
  }
]

export default function ThemePage() {
  const [currentTheme, setCurrentTheme] = useState<string>('cyan-tech')
  const [saving, setSaving] = useState<string | null>(null)
  const [message, setMessage] = useState<string>('')

  useEffect(() => {
    fetchTheme()
  }, [])

  async function fetchTheme() {
    try {
      const response = await fetch('/api/theme')
      if (response.ok) {
        const data = await response.json()
        setCurrentTheme(data.theme_name || 'cyan-tech')
      }
    } catch (error) {
      console.error('Error fetching theme:', error)
    }
  }

  async function applyTheme(preset: any) {
    setSaving(preset.id)
    setMessage('')

    try {
      const response = await fetch('/api/theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preset.theme)
      })

      if (response.ok) {
        setCurrentTheme(preset.id)
        setMessage('Theme applied! Refresh your site to see changes.')
        setTimeout(() => setMessage(''), 3000)
      } else {
        throw new Error('Failed to save theme')
      }
    } catch (error) {
      console.error('Error saving theme:', error)
      setMessage('Failed to save theme. Please try again.')
    } finally {
      setSaving(null)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-2">Design Themes</h1>
        <p className="text-slate-400">Choose a complete design for your site - one click to apply</p>
        {message && (
          <div className={`mt-4 p-4 rounded-lg ${message.includes('Failed') ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
            {message}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {designPresets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => applyTheme(preset)}
            disabled={saving === preset.id}
            className={`relative text-left p-6 rounded-2xl border-2 transition-all ${
              currentTheme === preset.id
                ? 'border-cyan-500 bg-cyan-500/10 shadow-lg shadow-cyan-500/20'
                : 'border-slate-700 hover:border-slate-600 bg-slate-800/50 hover:bg-slate-800/70'
            } ${saving === preset.id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {currentTheme === preset.id && (
              <div className="absolute top-4 right-4 px-3 py-1 bg-cyan-500 text-white text-xs font-semibold rounded-full">
                Active
              </div>
            )}

            <div className={`h-20 rounded-xl bg-gradient-to-r ${preset.preview} mb-4 shadow-lg`} />

            <h3 className="text-xl font-bold text-slate-100 mb-2">{preset.name}</h3>
            <p className="text-sm text-slate-400 mb-4">{preset.description}</p>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="flex gap-1">
                <div
                  className="w-6 h-6 rounded border border-slate-600"
                  style={{ backgroundColor: preset.theme.primary_color }}
                />
                <div
                  className="w-6 h-6 rounded border border-slate-600"
                  style={{ backgroundColor: preset.theme.secondary_color }}
                />
              </div>
              <span className="capitalize">{preset.theme.card_style}</span>
              <span>•</span>
              <span className="capitalize">{preset.theme.background_style}</span>
            </div>

            {saving === preset.id && (
              <div className="mt-4 text-center text-sm text-cyan-400">
                Applying...
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="mt-12 bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-slate-100 mb-4">What gets applied?</h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-300">
          <div>
            <div className="font-semibold text-cyan-400 mb-2">Colors</div>
            <p>Primary and secondary color scheme</p>
          </div>
          <div>
            <div className="font-semibold text-cyan-400 mb-2">Background</div>
            <p>Solid, gradient, or mesh background</p>
          </div>
          <div>
            <div className="font-semibold text-cyan-400 mb-2">Cards</div>
            <p>Modern, minimal, or glassmorphism style</p>
          </div>
          <div>
            <div className="font-semibold text-cyan-400 mb-2">Typography</div>
            <p>Professional font pairing</p>
          </div>
          <div>
            <div className="font-semibold text-cyan-400 mb-2">Animations</div>
            <p>None, subtle, or full animations</p>
          </div>
          <div>
            <div className="font-semibold text-cyan-400 mb-2">Overall Feel</div>
            <p>Complete cohesive design system</p>
          </div>
        </div>
      </div>
    </div>
  )
}
