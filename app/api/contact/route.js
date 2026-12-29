import { getSupabase } from '@/lib/supabase'
import { Resend } from 'resend'

const escapeHtml = (value) =>
    value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export async function POST(req) {
    try {
        const { name, email, subject, message } = await req.json()

        if (![name, email, subject, message].every((v) => typeof v === 'string' && v.trim())) {
            return Response.json({ error: 'All fields are required' }, { status: 400 })
        }

        // The message counts as received only if it is stored or emailed
        let delivered = false

        // 1. Initialize Supabase
        const supabase = getSupabase()

        if (supabase) {
            const { error: supabaseError } = await supabase
                .from('messages')
                .insert([{ name, email, subject, message }])

            if (supabaseError) {
                console.error('Supabase Error:', supabaseError)
            } else {
                delivered = true
            }
        }

        // 2. Send Email via Resend
        try {
            if (process.env.RESEND_API_KEY) {
                const resend = new Resend(process.env.RESEND_API_KEY)
                const { error: sendError } = await resend.emails.send({
                    from: 'Portfolio <onboarding@resend.dev>',
                    to: process.env.OWNER_EMAIL,
                    subject: `New Portfolio Message: ${subject}`,
                    html: `
                        <h3>New Contact Message</h3>
                        <p><b>Name:</b> ${escapeHtml(name)}</p>
                        <p><b>Email:</b> ${escapeHtml(email)}</p>
                        <p><b>Subject:</b> ${escapeHtml(subject)}</p>
                        <p><b>Message:</b><br/>${escapeHtml(message)}</p>
                    `,
                })
                if (sendError) {
                    console.error('Resend Error:', sendError)
                } else {
                    delivered = true
                }
            }
        } catch (resendError) {
            console.error('Resend Error:', resendError)
        }

        if (!delivered) {
            return Response.json({ error: 'Message could not be delivered' }, { status: 502 })
        }

        // 3. Prepare WhatsApp Redirect
        const whatsappText = encodeURIComponent(
            `New Portfolio Message\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`
        )
        const whatsappUrl = `https://wa.me/${process.env.WHATSAPP_NUMBER}?text=${whatsappText}`

        return Response.json({ success: true, whatsappUrl })

    } catch (error) {
        console.error('API Error:', error)
        return Response.json({ error: 'Failed to process message' }, { status: 500 })
    }
}