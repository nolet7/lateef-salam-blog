import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export async function GET() {
  try {
    const supabase = createClient(supabaseUrl, supabaseAnonKey)

    const { data, error } = await supabase
      .from('contact_settings')
      .select('*')
      .maybeSingle()

    if (error) {
      console.error('Error fetching contact settings:', error)
      return NextResponse.json(
        { error: 'Failed to fetch contact settings' },
        { status: 500 }
      )
    }

    return NextResponse.json({ settings: data })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      global: {
        headers: {
          Authorization: authHeader
        }
      }
    })

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { email, phone, response_time, availability, linkedin_url, github_url, twitter_url } = body

    const { data: existingSettings } = await supabase
      .from('contact_settings')
      .select('id')
      .maybeSingle()

    if (existingSettings) {
      const { data, error } = await supabase
        .from('contact_settings')
        .update({
          email,
          phone: phone || '',
          response_time,
          availability,
          linkedin_url,
          github_url,
          twitter_url: twitter_url || '',
          updated_at: new Date().toISOString()
        })
        .eq('id', existingSettings.id)
        .select()
        .single()

      if (error) {
        console.error('Error updating contact settings:', error)
        return NextResponse.json(
          { error: 'Failed to update contact settings' },
          { status: 500 }
        )
      }

      return NextResponse.json({ success: true, data })
    } else {
      const { data, error } = await supabase
        .from('contact_settings')
        .insert({
          email,
          phone: phone || '',
          response_time,
          availability,
          linkedin_url,
          github_url,
          twitter_url: twitter_url || ''
        })
        .select()
        .single()

      if (error) {
        console.error('Error creating contact settings:', error)
        return NextResponse.json(
          { error: 'Failed to create contact settings' },
          { status: 500 }
        )
      }

      return NextResponse.json({ success: true, data })
    }
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
