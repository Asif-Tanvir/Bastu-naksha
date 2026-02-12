// Optional: Direct Google Calendar Integration
// Requires: npm install googleapis

import { google } from "googleapis"

// This is for direct Google Calendar integration
// You'll need to set up a Service Account in Google Cloud

export async function addToGoogleCalendar(appointmentData: {
  name: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  message: string
}) {
  try {
    // Initialize Google Calendar API
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/calendar"],
    })

    const calendar = google.calendar({ version: "v3", auth })

    // Create event
    const startDateTime = new Date(`${appointmentData.date}T${appointmentData.time}:00`)
    const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000) // 1 hour later

    const event = {
      summary: `Consultation - ${appointmentData.service}`,
      description: `
Client: ${appointmentData.name}
Email: ${appointmentData.email}
Phone: ${appointmentData.phone}
Service: ${appointmentData.service}

Details:
${appointmentData.message}
      `,
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: "Asia/Dhaka", // Bangladesh timezone
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: "Asia/Dhaka",
      },
      attendees: [{ email: appointmentData.email, displayName: appointmentData.name }],
      reminders: {
        useDefault: false,
        overrides: [
          { method: "email", minutes: 24 * 60 }, // 1 day before
          { method: "popup", minutes: 30 }, // 30 minutes before
        ],
      },
    }

    // Insert event into calendar
    const response = await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID || "primary",
      requestBody: event,
      sendUpdates: "all", // Send email to attendees
    })

    return {
      success: true,
      eventId: response.data.id,
      eventLink: response.data.htmlLink,
    }
  } catch (error) {
    console.error("Error adding to Google Calendar:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

// Example usage in your API route:
// import { addToGoogleCalendar } from '@/lib/google-calendar-integration'
// const result = await addToGoogleCalendar(appointmentData)
