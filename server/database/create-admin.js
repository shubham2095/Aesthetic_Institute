// Usage: npm run admin:create -- you@example.com "Your Name"
// Adds an admin, or sets a new password for an existing one.
import bcrypt from 'bcryptjs';
import { createInterface } from 'node:readline/promises';
import { pool } from '../src/db.js';
import { Admin } from '../src/models.js';

const [email = '', name = 'Admin'] = process.argv.slice(2);
if (!email.includes('@')) {
  console.error('Usage: npm run admin:create -- you@example.com "Your Name"');
  process.exit(1);
}

let password = process.env.ADMIN_PASSWORD;
if (!password) {
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  password = await prompt.question('Password (at least 10 characters): ');
  prompt.close();
}
if (password.length < 10) {
  console.error('Password must be at least 10 characters.');
  process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 12);
const existing = await Admin.findOne({ email: email.toLowerCase() });
if (existing) await Admin.update(existing._id, { passwordHash });
else await Admin.create({ email: email.toLowerCase(), name, passwordHash });
console.log(existing ? 'Password updated.' : 'Admin created.');
await pool.end();
