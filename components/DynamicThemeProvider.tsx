'use client'

import { useEffect, useState } from 'react'

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return '6 182 212'
  return `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`
}

export default function DynamicThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<any>(null)

  useEffect(() => {
    fetchTheme()
  }, [])

  useEffect(() => {
    if (!theme) return

    const root = document.documentElement
    const body = document.body

    root.style.setProperty('--primary-color', hexToRgb(theme.primary_color))
    root.style.setProperty('--secondary-color', hexToRgb(theme.secondary_color))

    body.className = body.className
      .split(' ')
      .filter((c) => !c.startsWith('bg-') && !c.startsWith('font-') && !c.startsWith('animations-'))
      .join(' ')

    body.classList.add(`bg-${theme.background_style}`)
    body.classList.add(`font-${theme.font_family}`)
    body.classList.add(`animations-${theme.animation_level}`)

    if (theme.custom_css) {
      let styleEl = document.getElementById('custom-theme-css')
      if (!styleEl) {
        styleEl = document.createElement('style')
        styleEl.id = 'custom-theme-css'
        document.head.appendChild(styleEl)
      }
      styleEl.textContent = theme.custom_css
    }
  }, [theme])

  async function fetchTheme() {
    try {
      const response = await fetch('/api/theme')
      if (response.ok) {
        const data = await response.json()
        setTheme(data)
      }
    } catch (error) {
      console.error('Error fetching theme:', error)
    }
  }

  return <>{children}</>
}
