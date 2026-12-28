// Usage: npm run admin:create -- you@example.com "Your Name"
// Adds an admin, or sets a new password for an existing one.
const { createInterface } = require('readline/promises');
const sequelize = require('../config/db');
const { saveAdmin } = require('../services/auth.service');

(async () => {
  try {
    const [email = '', name = 'Admin'] = process.argv.slice(2);
    if (!email.includes('@')) throw new Error('Usage: npm run admin:create -- you@example.com "Your Name"');
    let password = process.env.ADMIN_PASSWORD_INPUT;
    if (!password) {
      const prompt = createInterface({ input: process.stdin, output: process.stdout });
      password = await prompt.question('Password (at least 10 characters): ');
      prompt.close();
    }
    console.log((await saveAdmin({ email, name, password })) ? 'Admin created.' : 'Password updated.');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
})();
