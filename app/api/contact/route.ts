import { NextResponse } from "next/server"
import { sendContactEmail } from "@/lib/email-service"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Send contact email
    const emailResult = await sendContactEmail(data)

    if (!emailResult.success) {
      return NextResponse.json({ success: false, message: "Failed to send message" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully! We will get back to you soon.",
    })
  } catch (error) {
    console.error("Error sending contact message:", error)
    return NextResponse.json({ success: false, message: "Failed to send message" }, { status: 500 })
  }
}
