import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('theme_settings')
      .select('*')
      .maybeSingle()

    if (error) throw error

    return NextResponse.json(data || {
      theme_name: 'cyan-tech',
      primary_color: '#06b6d4',
      secondary_color: '#3b82f6',
      background_style: 'gradient',
      card_style: 'glassmorphism',
      font_family: 'inter',
      animation_level: 'subtle',
      custom_css: ''
    })
  } catch (error) {
    console.error('Error fetching theme:', error)
    return NextResponse.json({ error: 'Failed to fetch theme' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const { data: existing } = await supabase
      .from('theme_settings')
      .select('id')
      .maybeSingle()

    let result
    if (existing) {
      result = await supabase
        .from('theme_settings')
        .update({
          ...body,
          updated_at: new Date().toISOString()
        })
        .eq('id', existing.id)
        .select()
        .single()
    } else {
      result = await supabase
        .from('theme_settings')
        .insert({
          ...body,
          updated_at: new Date().toISOString()
        })
        .select()
        .single()
    }

    if (result.error) throw result.error

    return NextResponse.json(result.data)
  } catch (error) {
    console.error('Error saving theme:', error)
    return NextResponse.json({ error: 'Failed to save theme' }, { status: 500 })
  }
}
