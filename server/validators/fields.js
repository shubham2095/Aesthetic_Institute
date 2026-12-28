const { z } = require('zod');

const text = (max = 255) => z.string().trim().max(max);
const required = (max = 255) => text(max).min(1, 'Required');
const link = () => text(1000);
const email = z.string().trim().toLowerCase().pipe(z.email('Please add a valid email'));
const phone = text(20).min(6, 'Please add a valid phone number');

module.exports = { z, text, required, link, email, phone };
