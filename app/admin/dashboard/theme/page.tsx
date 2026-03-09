'use client'

import { useState, useEffect } from 'react'

const designPresets = [
  {
    name: 'Editorial Black',
    id: 'editorial-black',
    description: 'Clean editorial design with sharp typography - Wired inspired',
    preview: 'from-black via-zinc-900 to-black',
    theme: {
      theme_name: 'editorial-black',
      primary_color: '#000000',
      secondary_color: '#18181b',
      background_style: 'solid',
      card_style: 'minimal',
      font_family: 'inter',
      animation_level: 'none',
      custom_css: ''
    }
  },
  {
    name: 'Minimal Slate',
    id: 'minimal-slate',
    description: 'Professional gray tones with high contrast',
    preview: 'from-slate-900 to-slate-800',
    theme: {
      theme_name: 'minimal-slate',
      primary_color: '#1e293b',
      secondary_color: '#334155',
      background_style: 'solid',
      card_style: 'minimal',
      font_family: 'ibm-plex',
      animation_level: 'none',
      custom_css: ''
    }
  },
  {
    name: 'Corporate Blue',
    id: 'corporate-blue',
    description: 'Professional business blue',
    preview: 'from-blue-900 to-slate-900',
    theme: {
      theme_name: 'corporate-blue',
      primary_color: '#1e3a8a',
      secondary_color: '#1e40af',
      background_style: 'solid',
      card_style: 'modern',
      font_family: 'ibm-plex',
      animation_level: 'none',
      custom_css: ''
    }
  },
  {
    name: 'Charcoal Pro',
    id: 'charcoal-pro',
    description: 'Dark charcoal with subtle depth',
    preview: 'from-neutral-900 to-zinc-900',
    theme: {
      theme_name: 'charcoal-pro',
      primary_color: '#262626',
      secondary_color: '#404040',
      background_style: 'solid',
      card_style: 'minimal',
      font_family: 'inter',
      animation_level: 'none',
      custom_css: ''
    }
  },
  {
    name: 'Emerald Professional',
    id: 'emerald-pro',
    description: 'Sophisticated green for tech',
    preview: 'from-emerald-900 to-teal-900',
    theme: {
      theme_name: 'emerald-pro',
      primary_color: '#064e3b',
      secondary_color: '#065f46',
      background_style: 'solid',
      card_style: 'modern',
      font_family: 'inter',
      animation_level: 'subtle',
      custom_css: ''
    }
  },
  {
    name: 'Navy Executive',
    id: 'navy-exec',
    description: 'Deep navy for professional presence',
    preview: 'from-indigo-950 to-slate-900',
    theme: {
      theme_name: 'navy-exec',
      primary_color: '#1e1b4b',
      secondary_color: '#312e81',
      background_style: 'solid',
      card_style: 'modern',
      font_family: 'ibm-plex',
      animation_level: 'none',
      custom_css: ''
    }
  },
  {
    name: 'Monochrome',
    id: 'monochrome',
    description: 'Pure black and white contrast',
    preview: 'from-white via-gray-100 to-gray-200',
    theme: {
      theme_name: 'monochrome',
      primary_color: '#ffffff',
      secondary_color: '#f3f4f6',
      background_style: 'solid',
      card_style: 'minimal',
      font_family: 'inter',
      animation_level: 'none',
      custom_css: ''
    }
  }
]

export default function ThemePage() {
  const [currentTheme, setCurrentTheme] = useState<string>('editorial-black')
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
        setCurrentTheme(data.theme_name || 'editorial-black')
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
        setMessage('Theme applied successfully')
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
        <h1 className="text-3xl font-bold text-white mb-2">Professional Design Themes</h1>
        <p className="text-slate-400">Select a professional design - clean, editorial, and business-focused</p>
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
            className={`relative text-left p-6 rounded-xl border transition-all ${
              currentTheme === preset.id
                ? 'border-white bg-white/5 shadow-xl'
                : 'border-slate-800 hover:border-slate-700 bg-slate-900/30 hover:bg-slate-900/50'
            } ${saving === preset.id ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            {currentTheme === preset.id && (
              <div className="absolute top-4 right-4 px-3 py-1 bg-white text-black text-xs font-bold rounded">
                ACTIVE
              </div>
            )}

            <div className={`h-24 rounded-lg bg-gradient-to-r ${preset.preview} mb-4 border border-slate-800`} />

            <h3 className="text-xl font-bold text-white mb-2">{preset.name}</h3>
            <p className="text-sm text-slate-400 mb-4">{preset.description}</p>

            <div className="flex items-center gap-2 text-xs text-slate-500">
              <div className="flex gap-1.5">
                <div
                  className="w-7 h-7 rounded border border-slate-700"
                  style={{ backgroundColor: preset.theme.primary_color }}
                />
                <div
                  className="w-7 h-7 rounded border border-slate-700"
                  style={{ backgroundColor: preset.theme.secondary_color }}
                />
              </div>
              <span className="uppercase tracking-wider">{preset.theme.card_style}</span>
            </div>

            {saving === preset.id && (
              <div className="mt-4 text-center text-sm text-white">
                Applying...
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="mt-12 bg-slate-900/30 border border-slate-800 rounded-xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6">Design Philosophy</h2>
        <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-300">
          <div>
            <div className="font-bold text-white mb-2 uppercase tracking-wide text-xs">Typography</div>
            <p>Professional fonts designed for readability and editorial presence</p>
          </div>
          <div>
            <div className="font-bold text-white mb-2 uppercase tracking-wide text-xs">Color</div>
            <p>Sophisticated neutral palettes with high contrast and clarity</p>
          </div>
          <div>
            <div className="font-bold text-white mb-2 uppercase tracking-wide text-xs">Layout</div>
            <p>Clean minimal design focused on content and hierarchy</p>
          </div>
          <div>
            <div className="font-bold text-white mb-2 uppercase tracking-wide text-xs">Performance</div>
            <p>No unnecessary animations - fast and efficient</p>
          </div>
          <div>
            <div className="font-bold text-white mb-2 uppercase tracking-wide text-xs">Readability</div>
            <p>Optimal spacing and contrast for long-form content</p>
          </div>
          <div>
            <div className="font-bold text-white mb-2 uppercase tracking-wide text-xs">Professional</div>
            <p>Business-ready design suitable for technical content</p>
          </div>
        </div>
      </div>
    </div>
  )
}
