# Calendar Integration Guide

## Option 1: Cal.com (Recommended - Free & Easy)

Cal.com is the easiest way to integrate calendar bookings with your Google/iOS calendar.

### Setup Steps:

1. **Sign up for Cal.com**
   - Go to https://cal.com
   - Sign up with your Google account
   - This automatically connects to your Google Calendar

2. **Create Your Booking Link**
   - Set your availability hours
   - Set meeting duration (30 min, 1 hour, etc.)
   - Customize your booking page
   - Get your unique link (e.g., cal.com/bastunaksha)

3. **Update the Website**
   - Replace `https://cal.com/bastunaksha` in the appointments page with your actual Cal.com link
   - Appointments booked through Cal.com will automatically appear in your Google Calendar

4. **Benefits**
   - ✅ Automatic Google Calendar sync
   - ✅ Works with iOS Calendar (via Google Calendar)
   - ✅ Email notifications
   - ✅ Automatic timezone handling
   - ✅ Prevents double bookings
   - ✅ Free forever plan available

---

## Option 2: Google Calendar API Integration

For direct integration with Google Calendar from your website:

### Prerequisites:
- Google Cloud Project
- Google Calendar API enabled
- Service Account credentials

### Steps:

1. **Set up Google Cloud Project**
   \`\`\`bash
   # Install required package
   npm install googleapis
   \`\`\`

2. **Create API credentials**
   - Go to Google Cloud Console
   - Enable Google Calendar API
   - Create Service Account
   - Download JSON credentials

3. **Add Environment Variables**
   \`\`\`env
   GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
   GOOGLE_PRIVATE_KEY=your-private-key
   GOOGLE_CALENDAR_ID=your-calendar-id@gmail.com
   \`\`\`

4. **Implementation** (see google-calendar-integration.ts)

---

## Option 3: Email with ICS Attachment

The current implementation creates .ics calendar files that can be:
- Attached to email notifications
- Imported into any calendar app (Google, iOS, Outlook)

### To Use:

1. **Set up Email Service**
   - Use Resend, SendGrid, or Nodemailer
   - Add email credentials to environment variables

2. **The API route** (`/api/book-appointment`) already creates ICS files
   - Just need to connect to your email service
   - Attach the ICS file to notification emails

---

## Recommended Solution

**For immediate use:** Use Cal.com
- Takes 5 minutes to setup
- No coding required
- Professional booking experience
- Automatic calendar sync

**For custom integration:** Use the ICS file approach with email
- Works immediately
- No additional services needed
- Users add to their own calendar

---

## Environment Variables Needed

\`\`\`env
# For Email Integration (choose one)
RESEND_API_KEY=your_resend_api_key
# or
SENDGRID_API_KEY=your_sendgrid_api_key

# For Google Calendar Direct Integration (optional)
GOOGLE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY=your-private-key
GOOGLE_CALENDAR_ID=your-calendar-id@gmail.com

# Your contact email
CONTACT_EMAIL=your-email@bastunaksha.com
\`\`\`

---

## Testing

1. Book an appointment through the form
2. Check the console logs for ICS content
3. The ICS content can be:
   - Sent via email
   - Downloaded by the user
   - Posted to Google Calendar API

---

## Next Steps

Choose your preferred method:
1. **Quick Setup:** Set up Cal.com account (5 minutes)
2. **Email Setup:** Add Resend/SendGrid for email notifications with ICS files
3. **Full Integration:** Implement Google Calendar API for direct calendar creation
