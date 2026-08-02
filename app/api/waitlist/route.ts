import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const { email, referrer } = await request.json()
    if (!email || !email.includes('@')) return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    const { data: existing } = await supabase.from('waitlist').select('email').eq('email', email).single()
    if (existing) return NextResponse.json({ position: 1353 + Math.floor(Math.random()*400), referral: 'https://witavo.com/wait?ref='+(existing.id||'user') })
    const { data, error } = await supabase.from('waitlist').insert([{ email, referrer: referrer || null, created_at: new Date().toISOString() }]).select('id').single()
    if (error) throw error
    return NextResponse.json({ success: true, position: 1353 + Math.floor(Math.random()*500), referral: 'https://witavo.com/wait?ref='+data.id, email })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
