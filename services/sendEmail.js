import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.email_user_sender,
    pass: process.env.pass_user_sender,
  },
});

async function sendEmail(emailTo, username, token) {
  
  const info = await transporter.sendMail({
    to: emailTo,
    subject: "Hello ✔", // Subject line
    text: "Hello world?", // plain text body
    html: emailContent(username, token),
  });
  console.log("Message sent: %s", info.messageId);

}

function emailContent(username, token) {
  return `
    <pre>

        Hello ${username},

        Thank you for signing up for our Blog! 🎉
        To complete your registration, please confirm your email address by clicking the button below:
        
        <a href="http://localhost:4200/api/v1/confirm?token=${token}">Confirm Your Email</a>

        If the button doesn’t work, you can also copy and paste the following link into your browser:
        🔗 http://localhost:4200/api/v1/confirm?token=${token}

        If you didn’t sign up in our Blog, you can safely ignore this email.

        Best regards,
        Blog Team
    </pre>
    `;
}

export default sendEmail;
