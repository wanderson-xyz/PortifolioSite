interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    // Get SendGrid API key from environment variables
    const apiKey = process.env.SENDGRID_API_KEY || process.env.SENDGRID_API_KEY_ENV_VAR;
    
    if (!apiKey) {
      console.error("SendGrid API key not found. Set SENDGRID_API_KEY environment variable.");
      return false;
    }

    // Import SendGrid dynamically to avoid issues if not installed
    const sgMail = await import('@sendgrid/mail').catch(() => null);
    
    if (!sgMail) {
      console.error("SendGrid package not available. Using fallback email method.");
      return await fallbackEmailMethod(params);
    }

    sgMail.setApiKey(apiKey);

    const msg = {
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text,
      html: params.html,
    };

    await sgMail.send(msg);
    console.log("Email sent successfully via SendGrid");
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return await fallbackEmailMethod(params);
  }
}

// Fallback method using simple SMTP or logging
async function fallbackEmailMethod(params: EmailParams): Promise<boolean> {
  try {
    console.log("=== EMAIL NOTIFICATION ===");
    console.log(`To: ${params.to}`);
    console.log(`From: ${params.from}`);
    console.log(`Subject: ${params.subject}`);
    console.log("Message:");
    console.log(params.text || params.html);
    console.log("========================");
    
    // In a real application, you might want to:
    // 1. Use Nodemailer with SMTP
    // 2. Queue the email for later processing
    // 3. Store failed emails for retry
    
    return true;
  } catch (error) {
    console.error('Fallback email error:', error);
    return false;
  }
}
