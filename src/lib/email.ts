// БЕСПЛАТНАЯ email отправка через Gmail SMTP - БЕЗ РЕГИСТРАЦИИ НА СЕРВИСАХ!
// Просто используй свой Gmail аккаунт

interface EmailConfig {
  user: string
  pass: string
  from: string
}

function getEmailConfig(): EmailConfig {
  return {
    user: process.env.GMAIL_USER || '',
    pass: process.env.GMAIL_APP_PASSWORD || '',
    from: process.env.EMAIL_FROM || 'noreply@yourdomain.com'
  }
}

async function sendEmailViaGmail(to: string, subject: string, html: string) {
  const config = getEmailConfig()

  if (!config.user || !config.pass) {
    console.warn('⚠️ Gmail credentials not set. Email will be logged to console.')
    console.log('\n📧 ============ EMAIL ============')
    console.log('To:', to)
    console.log('Subject:', subject)
    console.log('Content:', html)
    console.log('================================\n')
    return { success: true, mode: 'console' }
  }

  try {
    // Используем nodemailer для отправки через Gmail
    const nodemailer = require('nodemailer')

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: config.user,
        pass: config.pass
      }
    })

    await transporter.sendMail({
      from: config.from,
      to,
      subject,
      html
    })

    return { success: true, mode: 'gmail' }
  } catch (error) {
    console.error('Failed to send email via Gmail:', error)
    // Fallback to console
    console.log('\n📧 ============ EMAIL (FALLBACK) ============')
    console.log('To:', to)
    console.log('Subject:', subject)
    console.log('Content:', html)
    console.log('================================\n')
    return { success: false, error }
  }
}

export async function sendPasswordResetEmail(email: string, token: string, name: string) {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${token}`

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Reset Your Password</h2>
      <p>Hi ${name},</p>
      <p>You requested to reset your password. Click the button below to create a new password:</p>
      <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #000; color: #fff; text-decoration: none; border-radius: 6px; margin: 20px 0;">
        Reset Password
      </a>
      <p>Or copy and paste this link into your browser:</p>
      <p style="color: #666; word-break: break-all;">${resetUrl}</p>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request this, you can safely ignore this email.</p>
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
      <p style="color: #999; font-size: 12px;">Link Manager - Your links, beautifully organized</p>
    </div>
  `

  return sendEmailViaGmail(email, 'Reset Your Password', html)
}

export async function sendVerificationEmail(email: string, token: string, name: string) {
  const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Welcome to Link Manager!</h2>
      <p>Hi ${name},</p>
      <p>Thanks for signing up! Please verify your email address to get started:</p>
      <a href="${verifyUrl}" style="display: inline-block; padding: 12px 24px; background-color: #000; color: #fff; text-decoration: none; border-radius: 6px; margin: 20px 0;">
        Verify Email
      </a>
      <p>Or copy and paste this link into your browser:</p>
      <p style="color: #666; word-break: break-all;">${verifyUrl}</p>
      <p>This link will expire in 24 hours.</p>
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
      <p style="color: #999; font-size: 12px;">Link Manager - Your links, beautifully organized</p>
    </div>
  `

  return sendEmailViaGmail(email, 'Verify Your Email Address', html)
}

export async function sendWelcomeEmail(email: string, name: string, username: string) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Welcome to Link Manager! 🎉</h2>
      <p>Hi ${name},</p>
      <p>Your account is now verified and ready to use!</p>
      <p>Your public profile is live at:</p>
      <a href="${process.env.NEXT_PUBLIC_APP_URL}/${username}" style="display: inline-block; padding: 12px 24px; background-color: #000; color: #fff; text-decoration: none; border-radius: 6px; margin: 20px 0;">
        View Your Profile
      </a>
      <p>Get started by:</p>
      <ul>
        <li>Adding your first links</li>
        <li>Customizing your theme and colors</li>
        <li>Sharing your profile link</li>
      </ul>
      <p>Need help? Check out our <a href="${process.env.NEXT_PUBLIC_APP_URL}/help">help center</a>.</p>
      <hr style="margin: 30px 0; border: none; border-top: 1px solid #eee;">
      <p style="color: #999; font-size: 12px;">Link Manager - Your links, beautifully organized</p>
    </div>
  `

  return sendEmailViaGmail(email, 'Welcome to Link Manager!', html)
}
