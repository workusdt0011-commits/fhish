import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendApplicationReceived(to: string, name: string, orderNumber: string) {
  return resend.emails.send({
    from: process.env.MAIL_FROM!,
    to,
    subject: "We've received your Shure Creators application - " + orderNumber,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #000000; color: #ffffff; padding: 40px; border-radius: 20px;">
        <div style="text-align: center; margin-bottom: 40px;">
          <div style="display: inline-block; background-color: #ffffff; color: #000000; padding: 10px 20px; border-radius: 8px; font-weight: 900; font-size: 24px; letter-spacing: -1px; font-style: italic;">S</div>
          <div style="margin-top: 15px; font-weight: 800; font-size: 14px; letter-spacing: 4px; color: rgba(255,255,255,0.6);">SHURE CREATORS</div>
        </div>
        
        <h1 style="font-size: 28px; font-weight: 700; margin-bottom: 24px; color: #ffffff;">Thank you for applying, ${name}.</h1>
        
        <p style="font-size: 16px; line-height: 1.6; color: #a1a1a1; margin-bottom: 32px;">
          Your application for the Shure Creators sponsorship program has been successfully received. Our team is now reviewing your channel and social presence.
        </p>

        <div style="background-color: #111111; border: 1px solid #222222; padding: 24px; border-radius: 16px; margin-bottom: 32px;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #666666; margin-bottom: 8px;">Application Reference</div>
          <div style="font-family: monospace; font-size: 20px; font-weight: 700; color: #ffffff;">${orderNumber}</div>
        </div>

        <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 16px;">What's next?</h3>
        <ul style="padding-left: 20px; color: #a1a1a1; line-height: 1.8; font-size: 15px; margin-bottom: 32px;">
          <li>Initial channel review (24-48 hours)</li>
          <li>Identity verification</li>
          <li>Equipment selection (once approved)</li>
        </ul>

        <p style="font-size: 14px; color: #666666; text-align: center; border-top: 1px solid #222222; pt-32px; padding-top: 32px;">
          This is an automated confirmation. If you have questions, please visit our creator portal.
          <br><br>
          © ${new Date().getFullYear()} Shure Incorporated. All rights reserved.
        </p>
      </div>
    `
  });
}

export async function sendConfirmation(to: string, name: string, orderNumber: string) {
  return resend.emails.send({
    from: process.env.MAIL_FROM!,
    to,
    subject: "Application approved — " + orderNumber,
    html: [
      '<div style="font-family:Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto">',
      '<h2 style="letter-spacing:-.02em">SHURE CREATORS</h2>',
      "<p>Hi " + name + ",</p>",
      "<p>Your creator application has been approved. Your gear is being packed and ships in 3-5 business days.</p>",
      '<p style="font:600 18px/1.4 monospace;background:#111;color:#d4ff00;padding:14px 18px;border-radius:8px">' + orderNumber + "</p>",
      "<p>Keep the product. Post your review. That is it.</p>",
      '<p style="color:#666;font-size:12px">Questions? privacy@shure.com</p>',
      "</div>"
    ].join("")
  });
}
