# Email Setup Guide for bastunaksha.com

## Option 1: Resend (Recommended - Best for Custom Domains)

Resend is the easiest way to send emails from your custom domain with excellent deliverability.

### Setup Steps:

1. **Sign up for Resend**
   - Go to https://resend.com
   - Sign up with your email
   - Free tier: 3,000 emails/month, 100 emails/day

2. **Verify Your Domain**
   - Go to "Domains" in Resend dashboard
   - Click "Add Domain"
   - Enter: `bastunaksha.com`
   - Add the DNS records to your domain provider (Vercel):

   \`\`\`
   Type: TXT
   Name: @
   Value: [provided by Resend]

   Type: CNAME
   Name: resend._domainkey
   Value: [provided by Resend]
   \`\`\`

3. **Get Your API Key**
   - Go to "API Keys" in Resend dashboard
   - Create new API key
   - Copy the key

4. **Add to Vercel Environment Variables**
   \`\`\`
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
   \`\`\`

5. **Install Package**
   \`\`\`bash
   npm install resend
   \`\`\`

6. **Deploy!** ✅

---

## Option 2: SendGrid (Alternative)

### Setup Steps:

1. **Sign up for SendGrid**
   - Go to https://sendgrid.com
   - Free tier: 100 emails/day

2. **Verify Your Domain**
   - Go to Settings > Sender Authentication
   - Authenticate your domain
   - Add DNS records to your domain

3. **Create API Key**
   - Go to Settings > API Keys
   - Create new API key
   - Copy the key

4. **Install Package**
   \`\`\`bash
   npm install @sendgrid/mail
   \`\`\`

5. **Add Environment Variable**
   \`\`\`
   SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxx
   \`\`\`

---

## Option 3: Gmail SMTP (Quick Test)

For testing purposes only (not recommended for production):

\`\`\`env
EMAIL_SERVER=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=asiftanvir@bastunaksha.com
EMAIL_PASSWORD=your-app-specific-password
\`\`\`

**Note:** You need to create an "App Password" in Google Account settings.

---

## DNS Records Setup (for Vercel Domain)

If you bought `bastunaksha.com` through Vercel or manage DNS there:

1. Go to Vercel Dashboard
2. Select your domain
3. Go to "DNS" tab
4. Add the records provided by Resend or SendGrid

### Example DNS Records for Resend:

\`\`\`
Type: TXT
Name: @
Value: resend-verification=xxxxxxxxxxxxx

Type: CNAME  
Name: resend._domainkey
Value: resend.domainkey.resend.com
\`\`\`

---

## Testing Your Setup

After setting up, test by:

1. **Book an appointment** on your website
2. **Check your email** (asiftanvir@bastunaksha.com)
3. **Check spam folder** if not in inbox
4. **Open calendar invite** (.ics file) to add to Google Calendar

---

## Features Included:

✅ **Appointment Notifications**
   - Email sent to: asiftanvir@bastunaksha.com
   - CC to client
   - Calendar invite (.ics) attached
   - Professional HTML email template

✅ **Quotation Requests**
   - Email notification with all project details
   - CC to client
   - Professional formatting

✅ **Contact Form**
   - Email notification
   - Reply-to set to client's email
   - Professional formatting

---

## Troubleshooting

**Emails not sending?**
1. Check environment variable is set correctly
2. Verify domain DNS records are propagated (can take 24-48 hours)
3. Check Resend/SendGrid dashboard for errors
4. Check spam folder

**Calendar not working?**
1. Make sure .ics file is attached
2. Check email client supports calendar invites
3. Try downloading .ics and opening manually

---

## Cost Comparison

| Service | Free Tier | Best For |
|---------|-----------|----------|
| **Resend** | 3,000/month | Custom domains, easy setup |
| **SendGrid** | 100/day | Established service |
| **Gmail SMTP** | Unlimited* | Testing only |

*Gmail has sending limits per day

---

## Recommendation

**Use Resend** - It's built for modern applications, has the best developer experience, and excellent deliverability rates for custom domains.
