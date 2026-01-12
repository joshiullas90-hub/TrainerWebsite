# EmailJS Setup Instructions

The contact form is configured to send emails using EmailJS. Follow these steps to complete the setup:

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)
3. Verify your email address

## Step 2: Add Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail recommended)
4. Follow the instructions to connect your email account
5. Copy the **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. Use this template structure:

**Template Name:** `Skills Interest Notification`

**Subject:** `New Skills Interest - {{user_name}}`

**Content:**
```
New Skills Interest Submission

Contact Details:
==================
Name: {{user_name}}
Email: {{user_email}}
Phone: {{user_phone}}
WhatsApp: {{user_whatsapp}}

Selected Skills ({{skills_count}}):
==================
{{skills_list}}

Please follow up with this lead at your earliest convenience.

---
Sent from SkillBridge Website
```

4. Save the template and copy the **Template ID** (e.g., `template_xyz789`)

## Step 4: Get Public Key

1. Go to **Account** > **General** in EmailJS dashboard
2. Find your **Public Key** (e.g., `abcXYZ123_public_key`)
3. Copy this key

## Step 5: Configure the Website

Open `d:\NewWebsite\js\script.js` and replace these placeholders:

### Line ~7-9: Initialize EmailJS
```javascript
emailjs.init('YOUR_PUBLIC_KEY'); // Replace with your actual public key
```

### Line ~260-263: Configure Email Service
```javascript
return emailjs.send(
    'YOUR_SERVICE_ID',      // Replace with your service ID
    'YOUR_TEMPLATE_ID',     // Replace with your template ID
    templateParams
);
```

## Step 6: Set Up Multiple Recipients

To send to both email addresses (joshiullas90@gmail.com and namrathamanju5@gmail.com), you have two options:

### Option A: In EmailJS Template Settings
1. Edit your template in EmailJS dashboard
2. In **Settings** tab, add both emails in the **To Email** field:
   ```
   joshiullas90@gmail.com, namrathamanju5@gmail.com
   ```

### Option B: Send Two Separate Emails (in code)
Modify the `sendEmailNotifications` function to send two emails:

```javascript
async function sendEmailNotifications(contactData) {
    const templateParams = {
        user_name: contactData.name,
        user_email: contactData.email,
        user_phone: contactData.phone,
        user_whatsapp: contactData.whatsapp,
        selected_skills: contactData.selectedSkills.join(', '),
        skills_count: contactData.selectedSkills.length,
        skills_list: contactData.selectedSkills.map((skill, index) => `${index + 1}. ${skill}`).join('\\n')
    };
    
    // Send to first email
    await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        ...templateParams,
        to_email: 'joshiullas90@gmail.com'
    });
    
    // Send to second email
    await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        ...templateParams,
        to_email: 'namrathamanju5@gmail.com'
    });
}
```

## Step 7: Test the Integration

1. Refresh your website
2. Click "View All Services"
3. Select some skills
4. Click "Submit My Interests"
5. Fill in the contact form
6. Click "Submit & Send Details"
7. Check both email inboxes for the notification

## Troubleshooting

**Error: "EmailJS is not defined"**
- Make sure the EmailJS script is loaded in your HTML head section
- Check browser console for any errors

**Emails not received:**
- Verify your Service ID and Template ID are correct
- Check EmailJS dashboard for failed sends
- Verify email addresses are correct in template settings
- Check spam/junk folders

**Rate limit exceeded:**
- Free plan allows 200 emails/month
- Upgrade to paid plan for more emails
- Monitor usage in EmailJS dashboard

## Alternative: Using Formspree (No Setup Required)

If you prefer a simpler solution without JavaScript configuration:

1. Go to [https://formspree.io/](https://formspree.io/)
2. Sign up and create a new form
3. Add both email addresses as recipients
4. Replace the form action in HTML:

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- form fields -->
</form>
```

## Security Notes

- Never commit your EmailJS keys to public repositories
- Consider using environment variables for production
- Monitor EmailJS usage to prevent abuse
- Set up reCAPTCHA in EmailJS settings to prevent spam

## Support

- EmailJS Documentation: https://www.emailjs.com/docs/
- EmailJS Support: support@emailjs.com
- Contact for help: joshiullas90@gmail.com
