const nodemailer = require('nodemailer');

// Mock transporter using Ethereal (or actual credentials from .env)
const createTransporter = async () => {
    // If no real credentials, use Ethereal for testing
    if (!process.env.EMAIL_USER) {
        let testAccount = await nodemailer.createTestAccount();
        return nodemailer.createTransport({
            host: "smtp.ethereal.email",
            port: 587,
            secure: false,
            auth: {
                user: testAccount.user,
                pass: testAccount.pass,
            },
        });
    }

    return nodemailer.createTransport({
        service: 'gmail', // or other service
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });
};

const sendRegistrationEmail = async (email, name) => {
    const transporter = await createTransporter();
    const info = await transporter.sendMail({
        from: '"Support a Child Platform" <noreply@supportachild.ng>',
        to: email,
        subject: "Welcome to Support a Child Platform!",
        text: `Hi ${name},\n\nThank you for joining our mission to keep children in Nigeria in school. Your support makes a difference!\n\nBest regards,\nThe Team`,
        html: `<p>Hi <b>${name}</b>,</p><p>Thank you for joining our mission to keep children in Nigeria in school. Your support makes a difference!</p><p>Best regards,<br>The Team</p>`
    });
    console.log("Registration email sent: %s", info.messageId);
    if (!process.env.EMAIL_USER) console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
};

const sendReminderEmail = async (email, name, amount) => {
    const transporter = await createTransporter();
    const info = await transporter.sendMail({
        from: '"Support a Child Platform" <reminders@supportachild.ng>',
        to: email,
        subject: "Monthly Pledge Reminder",
        text: `Hi ${name},\n\nThis is a friendly reminder to make your monthly payment of ${amount.toLocaleString()} Naira as pledged. Thank you for your continued support!\n\nBest regards,\nThe Team`,
        html: `<p>Hi <b>${name}</b>,</p><p>This is a friendly reminder to make your monthly payment of <b>${amount.toLocaleString()} Naira</b> as pledged. Thank you for your continued support!</p><p>Best regards,<br>The Team</p>`
    });
    console.log("Reminder email sent: %s", info.messageId);
    if (!process.env.EMAIL_USER) console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
};

module.exports = { sendRegistrationEmail, sendReminderEmail };
