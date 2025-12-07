import nodemailer from "nodemailer";

const smtpOptions = {
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587"),
    secure: process.env.SMTP_PORT === "465", // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
};

export const transporter = nodemailer.createTransport(smtpOptions);

export const sendResetEmail = async (to: string, token: string) => {
    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;

    await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to,
        subject: "Reset your Exira password",
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #000;">Reset Password Request</h2>
        <p>You requested to reset your password for Exira. Click the link below to proceed:</p>
        <p>
          <a href="${resetUrl}" style="display: inline-block; background-color: #00ff00; color: #000; padding: 10px 20px; text-decoration: none; font-weight: bold; border: 2px solid #000;">
            Reset Password
          </a>
        </p>
        <p>Or copy this link: <br/> ${resetUrl}</p>
        <p>This link expires in 1 hour.</p>
        <p>If you didn't request this, please ignore this email.</p>
      </div>
    `,
    });
};

export const sendWelcomeEmail = async (to: string, name: string) => {
    await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to,
        subject: "Welcome to Exira!",
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 2px solid #000; padding: 20px;">
        <h1 style="color: #000; text-transform: uppercase;">Welcome to Exira</h1>
        <p>Hi ${name || "there"},</p>
        <p>Thank you for joining Exira, the future of sustainable investing.</p>
        <p>You can now explore projects and start your investment journey.</p>
        <br/>
        <a href="${process.env.NEXTAUTH_URL}/projects" style="background-color: #00ff00; color: #000; padding: 10px 20px; text-decoration: none; font-weight: bold; border: 2px solid #000; text-transform: uppercase;">
          Explore Projects
        </a>
      </div>
    `,
    });
};

export const sendInvestmentEmail = async (
    to: string,
    userName: string,
    projectName: string,
    shares: number,
    amount: number,
    transactionId: string
) => {
    await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to,
        subject: `Investment Confirmation - ${projectName}`,
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 2px solid #000; padding: 20px;">
        <h1 style="color: #000; text-transform: uppercase; border-bottom: 2px solid #000; padding-bottom: 10px;">Investment Confirmed</h1>
        <p>Hi ${userName || "Investor"},</p>
        <p>Your investment in <strong>${projectName}</strong> has been successfully processed.</p>
        
        <div style="background-color: #f0f0f0; padding: 15px; margin: 20px 0; border: 1px solid #ccc;">
          <h3 style="margin-top: 0;">INVOICE DETAILS</h3>
          <p><strong>Transaction ID:</strong> ${transactionId}</p>
          <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
          <hr style="border-top: 1px dashed #000;"/>
          <p><strong>Project:</strong> ${projectName}</p>
          <p><strong>Shares Bought:</strong> ${shares}</p>
          <p><strong>Price per Share:</strong> ₹100</p>
          <h2 style="margin-bottom: 0;">Total Paid: ₹${amount}</h2>
        </div>

        <p>Thank you for supporting sustainable energy.</p>
        <br/>
        <a href="${process.env.NEXTAUTH_URL}/dashboard" style="background-color: #000; color: #fff; padding: 10px 20px; text-decoration: none; font-weight: bold; text-transform: uppercase;">
          View Dashboard
        </a>
      </div>
    `,
    });
};
