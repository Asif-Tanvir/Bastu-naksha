// Email service using Resend (recommended for custom domains)
// Install: npm install resend

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendAppointmentEmail(data: {
  name: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  message: string
  icsContent: string
}) {
  try {
    const { data: emailData, error } = await resend.emails.send({
      from: "Bastu Naksha Associates <asiftanvir@bastunaksha.com>",
      to: ["asiftanvir@bastunaksha.com"], // Your email where you'll receive notifications
      cc: [data.email], // Send copy to the client
      subject: `New Appointment Request - ${data.service}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
              .info-row { margin: 15px 0; padding: 10px; background: white; border-radius: 5px; }
              .label { font-weight: bold; color: #667eea; }
              .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🏢 New Appointment Request</h1>
              </div>
              <div class="content">
                <div class="info-row">
                  <span class="label">Client Name:</span> ${data.name}
                </div>
                <div class="info-row">
                  <span class="label">Email:</span> ${data.email}
                </div>
                <div class="info-row">
                  <span class="label">Phone:</span> ${data.phone}
                </div>
                <div class="info-row">
                  <span class="label">Service:</span> ${data.service}
                </div>
                <div class="info-row">
                  <span class="label">Date:</span> ${new Date(data.date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                </div>
                <div class="info-row">
                  <span class="label">Time:</span> ${data.time}
                </div>
                <div class="info-row">
                  <span class="label">Message:</span><br/>
                  ${data.message}
                </div>
                <div class="footer">
                  <p>📅 A calendar invitation (.ics file) is attached to this email.</p>
                  <p>Click to add this appointment to your Google Calendar or iOS Calendar.</p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
      attachments: [
        {
          filename: "appointment.ics",
          content: Buffer.from(data.icsContent),
        },
      ],
    })

    if (error) {
      console.error("Email error:", error)
      return { success: false, error }
    }

    return { success: true, data: emailData }
  } catch (error) {
    console.error("Failed to send email:", error)
    return { success: false, error }
  }
}

export async function sendQuotationEmail(data: {
  name: string
  email: string
  phone: string
  projectType: string
  budget: string
  location: string
  plotSize: string
  description: string
}) {
  try {
    const { data: emailData, error } = await resend.emails.send({
      from: "Bastu Naksha Associates <asiftanvir@bastunaksha.com>",
      to: ["asiftanvir@bastunaksha.com"],
      cc: [data.email],
      subject: `New Quotation Request - ${data.projectType}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
              .info-row { margin: 15px 0; padding: 10px; background: white; border-radius: 5px; }
              .label { font-weight: bold; color: #667eea; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>💰 New Quotation Request</h1>
              </div>
              <div class="content">
                <div class="info-row">
                  <span class="label">Client Name:</span> ${data.name}
                </div>
                <div class="info-row">
                  <span class="label">Email:</span> ${data.email}
                </div>
                <div class="info-row">
                  <span class="label">Phone:</span> ${data.phone}
                </div>
                <div class="info-row">
                  <span class="label">Project Type:</span> ${data.projectType}
                </div>
                <div class="info-row">
                  <span class="label">Budget:</span> ${data.budget}
                </div>
                <div class="info-row">
                  <span class="label">Location:</span> ${data.location}
                </div>
                <div class="info-row">
                  <span class="label">Plot Size:</span> ${data.plotSize}
                </div>
                <div class="info-row">
                  <span class="label">Description:</span><br/>
                  ${data.description}
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error("Email error:", error)
      return { success: false, error }
    }

    return { success: true, data: emailData }
  } catch (error) {
    console.error("Failed to send email:", error)
    return { success: false, error }
  }
}

export async function sendContactEmail(data: {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}) {
  try {
    const { data: emailData, error } = await resend.emails.send({
      from: "Bastu Naksha Associates <asiftanvir@bastunaksha.com>",
      to: ["asiftanvir@bastunaksha.com"],
      replyTo: data.email,
      subject: `Contact Form: ${data.subject}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
              .info-row { margin: 15px 0; padding: 10px; background: white; border-radius: 5px; }
              .label { font-weight: bold; color: #667eea; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>📧 New Contact Form Submission</h1>
              </div>
              <div class="content">
                <div class="info-row">
                  <span class="label">Name:</span> ${data.name}
                </div>
                <div class="info-row">
                  <span class="label">Email:</span> ${data.email}
                </div>
                <div class="info-row">
                  <span class="label">Phone:</span> ${data.phone}
                </div>
                <div class="info-row">
                  <span class="label">Subject:</span> ${data.subject}
                </div>
                <div class="info-row">
                  <span class="label">Message:</span><br/>
                  ${data.message}
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error("Email error:", error)
      return { success: false, error }
    }

    return { success: true, data: emailData }
  } catch (error) {
    console.error("Failed to send email:", error)
    return { success: false, error }
  }
}
