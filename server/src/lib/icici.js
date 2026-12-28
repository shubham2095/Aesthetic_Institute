import { createHmac, timingSafeEqual } from 'node:crypto';
import { config } from '../config.js';

export const txnDate = (now = new Date()) =>
  [now.getFullYear(), now.getMonth() + 1, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((part) => String(part).padStart(2, '0'))
    .join('');

// ICICI signs the values in alphabetical key order, joined without separators
export const sign = (data) => {
  const text = Object.keys(data).sort().map((key) => data[key]).join('');
  return createHmac('sha256', config.payments.secretKey).update(text).digest('hex');
};

export const isSigned = ({ secureHash, ...data }) => {
  if (typeof secureHash !== 'string') return false;
  const expected = Buffer.from(sign(data));
  const received = Buffer.from(secureHash);
  return expected.length === received.length && timingSafeEqual(expected, received);
};

export const startPayment = async ({ merchantTxnNo, amount, email, phone, date }) => {
  const { merchantId, aggregatorId, returnUrl, initiateUrl } = config.payments;
  const body = {
    merchantId,
    aggregatorID: aggregatorId,
    merchantTxnNo,
    amount: amount.toFixed(2),
    currencyCode: '356',
    transactionType: 'SALE',
    txnDate: date,
    returnURL: returnUrl,
    customerEmailID: email,
    customerMobileNo: phone,
  };
  const response = await fetch(initiateUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, secureHash: sign(body) }),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`Payment gateway returned ${response.status}`);
  return response.json();
};
