'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const themePresets = [
  {
    name: 'Cyan Tech',
    id: 'cyan-tech',
    primary: '#06b6d4',
    secondary: '#3b82f6',
    description: 'Modern cyan and blue gradient - Current default'
  },
  {
    name: 'Emerald Pro',
    id: 'emerald-pro',
    primary: '#10b981',
    secondary: '#059669',
    description: 'Professional green tones'
  },
  {
    name: 'Purple Dream',
    id: 'purple-dream',
    primary: '#a855f7',
    secondary: '#8b5cf6',
    description: 'Bold purple gradients'
  },
  {
    name: 'Orange Energy',
    id: 'orange-energy',
    primary: '#f97316',
    secondary: '#ea580c',
    description: 'Vibrant orange and warm tones'
  },
  {
    name: 'Rose Gold',
    id: 'rose-gold',
    primary: '#f43f5e',
    secondary: '#ec4899',
    description: 'Elegant rose and pink'
  },
  {
    name: 'Midnight Blue',
    id: 'midnight-blue',
    primary: '#3b82f6',
    secondary: '#1e40af',
    description: 'Deep blue professional'
  },
  {
    name: 'Neutral Dark',
    id: 'neutral-dark',
    primary: '#64748b',
    secondary: '#475569',
    description: 'Minimalist gray tones'
  }
]

const backgroundStyles = [
  { id: 'solid', name: 'Solid Dark', description: 'Clean solid background' },
  { id: 'gradient', name: 'Subtle Gradient', description: 'Smooth color transitions' },
  { id: 'mesh', name: 'Mesh Gradient', description: 'Modern mesh pattern' }
]

const cardStyles = [
  { id: 'modern', name: 'Modern', description: 'Clean borders and shadows' },
  { id: 'minimal', name: 'Minimal', description: 'Simple and understated' },
  { id: 'glassmorphism', name: 'Glassmorphism', description: 'Frosted glass effect' }
]

const fontFamilies = [
  { id: 'inter', name: 'Inter', description: 'Clean and modern sans-serif' },
  { id: 'space-grotesk', name: 'Space Grotesk', description: 'Geometric and technical' },
  { id: 'ibm-plex', name: 'IBM Plex', description: 'Professional and readable' }
]

const animationLevels = [
  { id: 'none', name: 'None', description: 'No animations' },
  { id: 'subtle', name: 'Subtle', description: 'Gentle hover effects' },
  { id: 'full', name: 'Full', description: 'Rich animations' }
]

export default function ThemePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [theme, setTheme] = useState({
    theme_name: 'cyan-tech',
    primary_color: '#06b6d4',
    secondary_color: '#3b82f6',
    background_style: 'gradient',
    card_style: 'glassmorphism',
    font_family: 'inter',
    animation_level: 'subtle',
    custom_css: ''
  })

  useEffect(() => {
    fetchTheme()
  }, [])

  async function fetchTheme() {
    setLoading(true)
    try {
      const response = await fetch('/api/theme')
      if (response.ok) {
        const data = await response.json()
        setTheme(data)
      }
    } catch (error) {
      console.error('Error fetching theme:', error)
    } finally {
      setLoading(false)
    }
  }

  async function saveTheme() {
    setSaving(true)
    try {
      const response = await fetch('/api/theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(theme)
      })

      if (response.ok) {
        alert('Theme saved successfully! Refresh your site to see changes.')
      } else {
        throw new Error('Failed to save theme')
      }
    } catch (error) {
      console.error('Error saving theme:', error)
      alert('Failed to save theme. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  function applyPreset(preset: any) {
    setTheme({
      ...theme,
      theme_name: preset.id,
      primary_color: preset.primary,
      secondary_color: preset.secondary
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-slate-400">Loading theme settings...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 mb-2">Theme Customization</h1>
          <p className="text-slate-400">Customize the look and feel of your site</p>
        </div>
        <button
          onClick={saveTheme}
          disabled={saving}
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-semibold rounded-xl transition-all duration-300 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Theme'}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          <section className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Color Presets</h2>
            <p className="text-sm text-slate-400 mb-6">Choose a pre-configured color scheme</p>
            <div className="grid gap-3">
              {themePresets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => applyPreset(preset)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    theme.theme_name === preset.id
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                      <div
                        className="w-8 h-8 rounded-lg"
                        style={{ backgroundColor: preset.primary }}
                      />
                      <div
                        className="w-8 h-8 rounded-lg"
                        style={{ backgroundColor: preset.secondary }}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-slate-100">{preset.name}</div>
                      <div className="text-sm text-slate-400">{preset.description}</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Custom Colors</h2>
            <p className="text-sm text-slate-400 mb-6">Fine-tune your color palette</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Primary Color
                </label>
                <div className="flex gap-4 items-center">
                  <input
                    type="color"
                    value={theme.primary_color}
                    onChange={(e) => setTheme({ ...theme, primary_color: e.target.value })}
                    className="w-16 h-12 rounded-lg cursor-pointer border border-slate-700"
                  />
                  <input
                    type="text"
                    value={theme.primary_color}
                    onChange={(e) => setTheme({ ...theme, primary_color: e.target.value })}
                    className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-100"
                    placeholder="#06b6d4"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Secondary Color
                </label>
                <div className="flex gap-4 items-center">
                  <input
                    type="color"
                    value={theme.secondary_color}
                    onChange={(e) => setTheme({ ...theme, secondary_color: e.target.value })}
                    className="w-16 h-12 rounded-lg cursor-pointer border border-slate-700"
                  />
                  <input
                    type="text"
                    value={theme.secondary_color}
                    onChange={(e) => setTheme({ ...theme, secondary_color: e.target.value })}
                    className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-100"
                    placeholder="#3b82f6"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Background Style</h2>
            <div className="grid gap-3">
              {backgroundStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setTheme({ ...theme, background_style: style.id })}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    theme.background_style === style.id
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                  }`}
                >
                  <div className="font-semibold text-slate-100">{style.name}</div>
                  <div className="text-sm text-slate-400">{style.description}</div>
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Card Style</h2>
            <div className="grid gap-3">
              {cardStyles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setTheme({ ...theme, card_style: style.id })}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    theme.card_style === style.id
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                  }`}
                >
                  <div className="font-semibold text-slate-100">{style.name}</div>
                  <div className="text-sm text-slate-400">{style.description}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Typography</h2>
            <div className="grid gap-3">
              {fontFamilies.map((font) => (
                <button
                  key={font.id}
                  onClick={() => setTheme({ ...theme, font_family: font.id })}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    theme.font_family === font.id
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                  }`}
                >
                  <div className="font-semibold text-slate-100">{font.name}</div>
                  <div className="text-sm text-slate-400">{font.description}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Animations</h2>
            <div className="grid gap-3">
              {animationLevels.map((level) => (
                <button
                  key={level.id}
                  onClick={() => setTheme({ ...theme, animation_level: level.id })}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    theme.animation_level === level.id
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'
                  }`}
                >
                  <div className="font-semibold text-slate-100">{level.name}</div>
                  <div className="text-sm text-slate-400">{level.description}</div>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-slate-800/30 border border-slate-700/50 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-100 mb-4">Custom CSS</h2>
            <p className="text-sm text-slate-400 mb-4">Add custom CSS to further customize your site</p>
            <textarea
              value={theme.custom_css}
              onChange={(e) => setTheme({ ...theme, custom_css: e.target.value })}
              rows={8}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-slate-100 font-mono text-sm resize-none"
              placeholder=".custom-class { color: #fff; }"
            />
          </section>
        </div>
      </div>
    </div>
  )
}
