// Emails the institute when someone sends a form. The lead is already saved in the database, so a mail problem never loses it.
const nodemailer = require('nodemailer');
const env = require('../config/env');

const { host, port, user, pass, from, to } = env.mail;
const enabled = Boolean(host && user && pass && to);
// Port 465 is encrypted from the start; other ports must switch to encryption before the password is sent
const secure = port === 465;

const transport =
  enabled &&
  nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure && !['localhost', '127.0.0.1'].includes(host),
    auth: { user, pass },
    connectionTimeout: 10_000,
    socketTimeout: 20_000,
  });

// A flood of fake forms must not fill the inbox or get the mail account blocked
const PER_HOUR = 60;
let sentTimes = [];

const oneLine = (value) => String(value).replace(/\s+/g, ' ').trim();

const send = ({ subject, fields, replyTo }) =>
  transport.sendMail({
    from: { name: 'Aesthetic Institute website', address: from || user },
    to,
    replyTo,
    subject: oneLine(subject).slice(0, 150),
    text: Object.entries(fields)
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`)
      .join('\n'),
  });

/** Sends in the background: the visitor does not wait, and a failure is only logged. */
const notify = (message) => {
  if (!enabled) return;
  const hourAgo = Date.now() - 60 * 60 * 1000;
  sentTimes = sentTimes.filter((time) => time > hourAgo);
  if (sentTimes.length >= PER_HOUR) {
    console.warn('[mail] hourly limit reached, this lead was not emailed. It is saved in the admin.');
    return;
  }
  sentTimes.push(Date.now());
  send(message).catch((error) => console.error(`[mail] could not send: ${error.message}`));
};

module.exports = { enabled, notify, send, verify: () => transport.verify() };
