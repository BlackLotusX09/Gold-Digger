import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'youremail@gmail.com',      
    pass: 'your-app-password-here'    
  }
});

// 📩 Email sending function
async function sendEmail(to, subject, message) {
  const mailOptions = {
    from: 'GoldDigger <youremail@gmail.com>',
    to,
    subject,
    text: message
  };

  const info = await transporter.sendMail(mailOptions);
  console.log(`✅ Email sent to ${to}: ${info.response}`);
  return info;
}