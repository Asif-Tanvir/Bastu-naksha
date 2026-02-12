import { NextResponse } from "next/server"
import { sendQuotationEmail } from "@/lib/email-service"

export async function POST(request: Request) {
  try {
    const data = await request.json()

    // Send quotation email
    const emailResult = await sendQuotationEmail(data)

    if (!emailResult.success) {
      return NextResponse.json({ success: false, message: "Failed to send quotation request" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      message: "Quotation request submitted successfully! We will contact you soon.",
    })
  } catch (error) {
    console.error("Error submitting quotation:", error)
    return NextResponse.json({ success: false, message: "Failed to submit quotation request" }, { status: 500 })
  }
}
