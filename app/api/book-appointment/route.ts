import { NextResponse } from "next/server"
import { sendAppointmentEmail } from "@/lib/email-service"

// This creates an .ics calendar file
function createICSFile(data: {
  name: string
  email: string
  phone: string
  service: string
  date: string
  time: string
  message: string
}) {
  const startDateTime = new Date(`${data.date}T${data.time}:00`)
  const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000) // 1 hour later

  const formatDate = (date: Date) => {
    return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
  }

  const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Bastu Naksha Associates//Appointment//EN
CALSCALE:GREGORIAN
METHOD:REQUEST
BEGIN:VEVENT
UID:${Date.now()}@bastunaksha.com
DTSTAMP:${formatDate(new Date())}
DTSTART:${formatDate(startDateTime)}
DTEND:${formatDate(endDateTime)}
SUMMARY:Consultation - ${data.service}
DESCRIPTION:Client: ${data.name}\\nEmail: ${data.email}\\nPhone: ${data.phone}\\nService: ${data.service}\\n\\nDetails:\\n${data.message}
LOCATION:Bastu Naksha Associates Office
ORGANIZER;CN=Bastu Naksha Associates:mailto:asiftanvir@bastunaksha.com
ATTENDEE;CN=${data.name};RSVP=TRUE:mailto:${data.email}
STATUS:CONFIRMED
SEQUENCE:0
END:VEVENT
END:VCALENDAR`

  return icsContent
}

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Create ICS file content
    const icsContent = createICSFile(data)

    // Send email with calendar invite
    const emailResult = await sendAppointmentEmail({
      ...data,
      icsContent,
    })

    if (!emailResult.success) {
      return NextResponse.json({ success: false, message: "Failed to send email notification" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: "Appointment booked successfully! Check your email for calendar invite.",
    })
  } catch (error) {
    console.error("Error booking appointment:", error)
    return NextResponse.json({ success: false, message: "Failed to book appointment" }, { status: 500 })
  }
}
