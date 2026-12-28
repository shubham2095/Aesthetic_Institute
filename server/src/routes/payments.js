// Checkout orders and ICICI online payment
import { randomInt } from 'node:crypto';
import { Router } from 'express';
import { z } from 'zod';
import { config } from '../config.js';
import { found, HttpError, validate } from '../lib/errors.js';
import { isSigned, startPayment, txnDate } from '../lib/icici.js';
import * as schemas from '../lib/schemas.js';
import { protect } from '../middleware/auth.js';
import { formLimit } from '../middleware/limits.js';
import { Payment } from '../models.js';

const txnNumber = (prefix) => `${prefix}${Date.now()}${randomInt(1000)}`;

const assertOnlinePayment = (amount) => {
  if (!config.payments.enabled) {
    throw new HttpError(503, 'Online payment is not available yet. Please choose Cash on Delivery or contact us.');
  }
  if (!config.payments.amounts.includes(amount)) throw new HttpError(400, 'Invalid order amount');
};

// --- Checkout form (saves a cash order; online orders are created by /initiate)
export const checkout = Router();
checkout.post('/profile', formLimit, async (req, res) => {
  const { paymentMethod, amount, ...customer } = validate(schemas.order, req.body);
  if (paymentMethod === 'Online') {
    assertOnlinePayment(amount);
    return res.json({ success: true, message: 'Details received' });
  }
  const { firstName, lastName } = customer;
  const order = await Payment.create({
    merchantTxnNo: txnNumber('COD'),
    amount,
    currency: 'INR',
    status: 'Pending_Cash',
    paymentMethod: 'COD',
    txnDate: txnDate(),
    customerDetails: { ...customer, name: `${firstName} ${lastName}` },
  });
  res.json({ success: true, message: 'Order placed successfully (COD)', data: { merchantTxnNo: order.merchantTxnNo } });
});

const router = Router();

router.post('/initiate', formLimit, async (req, res) => {
  const { amount, customerName, customerEmail, customerMobile } = validate(schemas.payment, req.body);
  assertOnlinePayment(amount);
  const merchantTxnNo = txnNumber('TXN');
  const date = txnDate();
  const payment = await Payment.create({
    merchantTxnNo, amount, currency: 'INR', status: 'Initiated', paymentMethod: 'Online', txnDate: date,
    customerDetails: { name: customerName, email: customerEmail, phone: customerMobile },
  });
  const gateway = await startPayment({ merchantTxnNo, amount, email: customerEmail, phone: customerMobile, date });
  await Payment.update(payment._id, { gatewayResponse: gateway });
  res.json({ success: true, merchantTxnNo, paymentUrl: `${gateway.redirectURI}?tranCtx=${gateway.tranCtx}`, data: gateway });
});

// ICICI sends the customer back here
router.all('/callback', async (req, res) => {
  const body = { ...req.query, ...req.body };
  const done = (status, txn = '') => res.redirect(`${config.siteUrl}/payment-status?status=${status}&txn=${encodeURIComponent(txn)}`);

  // An unsigned or altered reply must never change an order
  if (!config.payments.enabled || !isSigned(body)) return done('Error');

  const payment = await Payment.findOne({ merchantTxnNo: String(body.merchantTxnNo) });
  if (!payment) return done('Error');
  if (payment.status !== 'Success') {
    payment.status = ['0000', '000'].includes(String(body.responseCode)) ? 'Success' : 'Failed';
    await Payment.update(payment._id, { status: payment.status, gatewayResponse: { ...payment.gatewayResponse, callback: body } });
  }
  done(payment.status, payment.merchantTxnNo);
});

// --- Admin
router.get('/', protect, async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 10));
  const status = req.query.status && req.query.status !== 'All' ? String(req.query.status) : undefined;
  const search = String(req.query.search || '').trim().replace(/[\\%_]/g, '\\$&');
  const extra = search ? { sql: 'merchantTxnNo LIKE ?', params: [`%${search}%`] } : undefined;

  const data = await Payment.find({ status }, { limit, offset: (page - 1) * limit, extra });
  const total = await Payment.count({ status }, extra);
  res.json({ success: true, count: data.length, total, pages: Math.ceil(total / limit), currentPage: page, data });
});

const statusChange = z.object({
  status: z.enum(['Initiated', 'Success', 'Failed', 'Cancelled', 'Pending_Cash']),
  verificationNote: z.string().max(1000).optional(),
});

router.patch('/:id/status', protect, async (req, res) => {
  found(await Payment.findById(req.params.id), 'Payment');
  res.json({ success: true, data: await Payment.update(req.params.id, validate(statusChange, req.body)) });
});

router.delete('/:id', protect, async (req, res) => {
  found(await Payment.remove(req.params.id), 'Payment');
  res.json({ success: true, message: 'Payment deleted successfully' });
});

// Public status check: no customer details
router.get('/:merchantTxnNo', async (req, res) => {
  const { merchantTxnNo, amount, status, paymentMethod, createdAt } = found(
    await Payment.findOne({ merchantTxnNo: req.params.merchantTxnNo }), 'Payment');
  res.json({ success: true, data: { merchantTxnNo, amount, status, paymentMethod, createdAt } });
});

export default router;
