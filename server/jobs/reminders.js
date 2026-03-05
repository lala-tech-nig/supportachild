const cron = require('node-cron');
const { readJson } = require('../services/db');
const { sendReminderEmail } = require('../services/email');

// Run on the 1st of every month at 08:00 AM
cron.schedule('0 8 1 * *', async () => {
    console.log('Running monthly reminder cron job...');
    const users = await readJson('users.json');
    const donors = users.filter(u => u.pledgeAmount >= 1000);

    for (const user of donors) {
        try {
            await sendReminderEmail(user.email, user.name, user.pledgeAmount);
        } catch (error) {
            console.error(`Failed to send reminder to ${user.email}:`, error);
        }
    }
});

console.log('Reminder cron job scheduled.');
