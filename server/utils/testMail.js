// Usage: npm run mail:test — checks the SMTP settings in .env and sends one test email to MAIL_TO
const env = require('../config/env');
const mail = require('../services/mail.service');

(async () => {
  try {
    if (!mail.enabled) throw new Error('Fill SMTP_HOST, SMTP_USER, SMTP_PASS and MAIL_TO in .env first');
    await mail.verify();
    await mail.send({ subject: 'Test email from the website', fields: { Message: 'SMTP is set up correctly.' } });
    console.log(`[mail] test email sent to ${env.mail.to}`);
  } catch (error) {
    console.error(`[mail] ${error.message}`);
    process.exitCode = 1;
  }
})();
