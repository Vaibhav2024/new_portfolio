import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { name, email, message, linkedin } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    // Configure Nodemailer for Brevo SMTP
    // Note: Provide these values in your .env.local file
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp-relay.brevo.com',
      port: Number(process.env.SMTP_PORT) || 587,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Create a beautiful manual HTML template
    const emailBodyHTML = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
        <div style="background-color: #030712; padding: 20px; text-align: center;">
          <h2 style="color: #ffffff; margin: 0; font-size: 24px;">New Contact Submission</h2>
        </div>
        <div style="padding: 30px; background-color: #ffffff;">
          <p style="font-size: 16px; color: #333; line-height: 1.5; margin-top: 0;">
            You have received a new message from your portfolio contact form.
          </p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #555; width: 100px;">Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #222;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #555;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #222;"><a href="mailto:${email}" style="color: #0066cc;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: bold; color: #555;">LinkedIn</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #222;">
                ${linkedin ? `<a href="${linkedin}" style="color: #0066cc;" target="_blank">${linkedin}</a>` : 'Not provided'}
              </td>
            </tr>
          </table>
          
          <div style="margin-top: 30px;">
            <h3 style="font-size: 16px; color: #333; border-bottom: 2px solid #030712; padding-bottom: 8px; display: inline-block; margin-bottom: 15px;">Message:</h3>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; font-size: 15px; color: #444; line-height: 1.6; white-space: pre-wrap;">${message}</div>
          </div>
        </div>
        <div style="background-color: #f5f5f5; padding: 15px; text-align: center; font-size: 13px; color: #888;">
          This email was generated from your portfolio website.
        </div>
      </div>
    `;

    const emailBodyText = `Name: ${name}\nEmail: ${email}\nLinkedIn: ${linkedin || 'Not provided'}\n\nMessage:\n${message}`;

    const mailOptions = {
      from: "Vaibhav Patil <patilvaibhu1656@gmail.com>", // Using the verified sender from your other project
      replyTo: email, // Set reply-to as the sender's email
      to: process.env.RECEIVER_EMAIL, // Your receiving email address
      subject: `New Contact Form Submission from ${name}`,
      html: emailBodyHTML,
      text: emailBodyText, 
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
