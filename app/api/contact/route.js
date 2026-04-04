import { getSupabase } from '@/lib/supabase'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req) {
    try {
        const { name, email, subject, message } = await req.json()

        // 1. Initialize Supabase
        const supabase = getSupabase()

        if (supabase) {
            const { error: supabaseError } = await supabase
                .from('messages')
                .insert([{ name, email, subject, message }])

            if (supabaseError) {
                console.error('Supabase Error:', supabaseError)
            }
        }

        // 2. Send Email via Resend
        try {
            if (process.env.RESEND_API_KEY) {
                await resend.emails.send({
                    from: 'Portfolio <onboarding@resend.dev>',
                    to: process.env.OWNER_EMAIL,
                    subject: `New Portfolio Message: ${subject}`,
                    html: `
                        <h3>New Contact Message</h3>
                        <p><b>Name:</b> ${name}</p>
                        <p><b>Email:</b> ${email}</p>
                        <p><b>Subject:</b> ${subject}</p>
                        <p><b>Message:</b><br/>${message}</p>
                    `,
                })
            }
        } catch (resendError) {
            console.error('Resend Error:', resendError)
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