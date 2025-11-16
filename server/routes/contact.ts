import express from 'express'
import { Resend } from 'resend'

const router = express.Router()
const resendApiKey = process.env.RESEND_API_KEY
const resend = resendApiKey ? new Resend(resendApiKey) : null

router.post('/contact', async (req, res) => {
  try {
    const { name, email, message, service, budget } = req.body ?? {}

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: 'Missing required fields.' })
    }

    if (!resend) {
      console.error('Resend API key is missing. Set RESEND_API_KEY in your environment.')
      return res.status(500).json({ ok: false, error: 'Email service is not configured.' })
    }

    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL!,
      to: process.env.CONTACT_TO_EMAIL!,
      replyTo: email,
      subject: `New enquiry from ${name} - Peak Web Studio`,
      html: `
        <h2>New enquiry from the website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${service ? `<p><strong>Service:</strong> ${service}</p>` : ''}
        ${budget ? `<p><strong>Budget:</strong> ${budget}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      `,
    })

    return res.json({ ok: true })
  } catch (error) {
    console.error('Contact error:', error)
    return res.status(500).json({ ok: false, error: 'Failed to send message.' })
  }
})

export default router
