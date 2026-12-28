import { ChevronDown, CircleAlert, LoaderCircle } from 'lucide-react';
import { initiatePayment, saveProfile } from '@/lib/checkout.js';
import { useLocation, useNavigate } from 'react-router';
import { useState } from 'react';
export const CheckoutPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const i = location.state?.total || 7999;
  const l = location.state?.quantity || 1;
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    phone: '',
    email: '',
    country: 'India',
    state: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    pinCode: '',
    orderNotes: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const y = (event) => {
    const { id: id2, value } = event.target;
    setForm((S) => ({
      ...S,
      [id2]: value,
    }));
  };
  const w = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);
    try {
      const C = {
        ...form,
        paymentMethod: paymentMethod === 'icici' ? 'Online' : 'COD',
        amount: i,
        courseId: '664a1b2c3d4e5f6789012345',
      };
      if ((await saveProfile(C), paymentMethod === 'icici')) {
        const T = `${form.firstName} ${form.lastName}`.trim();
        const A = await initiatePayment(i, '664a1b2c3d4e5f6789012345', T, form.email, form.phone);
        if (A.paymentUrl) {
          window.location.href = A.paymentUrl;
          return;
        }
        const E = A.data?.merchantTxnNo || A.merchantTxnNo;
        if (E) {
          localStorage.setItem('merchantTxnNo', E);
          navigate(`/payment-result/${E}`);
        } else if (!A.paymentUrl) throw new Error('Unable to initiate online payment');
      } else {
        alert('Order placed successfully with Cash on Delivery!');
        navigate('/');
      }
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-[var(--theme-surface)] pb-20 pt-10">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 text-center lg:text-left">
          <p className="theme-section-note mb-2">Final Step</p>
          <h1 className="text-4xl font-light text-[var(--theme-primary)]">
            {'Complete Your '}
            <span className="theme-heading-accent text-5xl">Order</span>
          </h1>
        </div>
        {errorMessage && (
          <div className="mb-8 rounded-2xl bg-red-50 p-6 text-sm text-red-600 border border-red-100 flex items-center gap-3">
            <CircleAlert size={18} />
            <span className="font-semibold">{errorMessage}</span>
          </div>
        )}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="space-y-10">
            <div className="flex items-baseline gap-3">
              <h2 className="theme-heading-accent text-3xl text-[var(--theme-primary)] whitespace-nowrap">
                Billing Details
              </h2>
              <div className="h-px w-full bg-[var(--theme-border)] opacity-50" />
            </div>
            <form id="checkout-form" onSubmit={w} className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="firstName"
                    className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                  >
                    {'First Name '}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    required
                    value={form.firstName}
                    onChange={y}
                    className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="lastName"
                    className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                  >
                    {'Last Name '}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    required
                    value={form.lastName}
                    onChange={y}
                    className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="companyName"
                  className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                >
                  Company name (optional)
                </label>
                <input
                  type="text"
                  id="companyName"
                  value={form.companyName}
                  onChange={y}
                  className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="country"
                  className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                >
                  {'Country / Region '}
                  <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    id="country"
                    value={form.country}
                    onChange={y}
                    className="w-full appearance-none rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                  >
                    <option value="India">India</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-6 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--theme-primary)]/40" />
                </div>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="addressLine1"
                  className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                >
                  {'Street address '}
                  <span className="text-red-500">*</span>
                </label>
                <div className="space-y-4">
                  <input
                    type="text"
                    id="addressLine1"
                    placeholder="House number and street name"
                    required
                    value={form.addressLine1}
                    onChange={y}
                    className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                  />
                  <input
                    type="text"
                    id="addressLine2"
                    placeholder="Apartment, suite, unit, etc. (optional)"
                    value={form.addressLine2}
                    onChange={y}
                    className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="city"
                  className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                >
                  {'Town / City '}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="city"
                  required
                  value={form.city}
                  onChange={y}
                  className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="state"
                    className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                  >
                    {'State '}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="state"
                      required
                      value={form.state}
                      onChange={y}
                      className="w-full appearance-none rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                    >
                      <option value="" disabled>
                        Select state...
                      </option>
                      <option value="Andaman and Nicobar Islands">Andaman and Nicobar Islands</option>
                      <option value="Andhra Pradesh">Andhra Pradesh</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Karnataka">Karnataka</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-6 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--theme-primary)]/40" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="pinCode"
                    className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                  >
                    {'PIN Code '}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="pinCode"
                    required
                    value={form.pinCode}
                    onChange={y}
                    className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                  >
                    {'Phone '}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    value={form.phone}
                    onChange={y}
                    className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                  >
                    {'Email address '}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={form.email}
                    onChange={y}
                    className="w-full rounded-full border border-[var(--theme-border)] bg-white px-7 py-4 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5"
                  />
                </div>
              </div>
            </form>
          </div>
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="flex items-baseline gap-3">
                <h2 className="theme-heading-accent text-3xl text-[var(--theme-primary)] whitespace-nowrap">
                  Additional Info
                </h2>
                <div className="h-px w-full bg-[var(--theme-border)] opacity-50" />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="orderNotes"
                  className="block text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]/70 ml-4"
                >
                  Order notes (optional)
                </label>
                <textarea
                  id="orderNotes"
                  placeholder="Notes about your order, e.g. special notes for delivery."
                  rows={4}
                  value={form.orderNotes}
                  onChange={y}
                  className="w-full rounded-3xl border border-[var(--theme-border)] bg-white px-7 py-5 text-sm font-medium outline-none transition-all focus:border-[var(--theme-primary)] focus:ring-4 focus:ring-[var(--theme-primary)]/5 resize-none"
                />
              </div>
            </div>
            <div className="space-y-8">
              <div className="flex items-baseline gap-3">
                <h2 className="theme-heading-accent text-3xl text-[var(--theme-primary)] whitespace-nowrap">
                  Your Order
                </h2>
                <div className="h-px w-full bg-[var(--theme-border)] opacity-50" />
              </div>
              <div className="overflow-hidden rounded-3xl border border-[var(--theme-border)] bg-white shadow-[0_15px_40px_rgba(90,16,35,0.06)]">
                <table className="w-full text-left">
                  <thead className="bg-[var(--theme-surface)]/50 text-[10px] font-black uppercase tracking-[0.25em] text-[var(--theme-primary)]/70">
                    <tr>
                      <th className="px-8 py-5">Product</th>
                      <th className="px-8 py-5 text-right">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--theme-border)]/40">
                    <tr>
                      <td className="px-8 py-6">
                        <p className="font-serif text-lg italic text-[var(--theme-primary)]">Faccon Summit</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--theme-brown-soft)] mt-0.5">
                          {'Quantity: '}
                          <span className="text-[var(--theme-primary)]">
                            {'× '}
                            {l}
                          </span>
                        </p>
                      </td>
                      <td className="px-8 py-6 text-right font-bold text-[var(--theme-primary)]">
                        ₹{i.toLocaleString('en-IN')}.00
                      </td>
                    </tr>
                    <tr className="bg-[var(--theme-surface)]/20">
                      <td className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-[var(--theme-brown-soft)]">
                        Subtotal
                      </td>
                      <td className="px-8 py-5 text-right font-bold text-[var(--theme-primary)]">
                        ₹{i.toLocaleString('en-IN')}.00
                      </td>
                    </tr>
                    <tr>
                      <td className="px-8 py-7 text-lg font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]">
                        Total
                      </td>
                      <td className="px-8 py-7 text-right">
                        <span className="text-3xl font-light text-[var(--theme-primary)]">
                          ₹{i.toLocaleString('en-IN')}
                        </span>
                        <span className="text-sm font-bold text-[var(--theme-primary)]">.00</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="space-y-6 rounded-3xl border border-[var(--theme-border)] bg-white p-8 shadow-[0_20px_50px_rgba(90,16,35,0.08)]">
                <div className="space-y-5">
                  <label className="relative flex cursor-pointer items-start gap-4 rounded-2xl border border-[var(--theme-border)] p-4 transition-all hover:bg-[var(--theme-surface)]/30 has-[:checked]:border-[var(--theme-primary)] has-[:checked]:bg-[var(--theme-primary)]/[0.03]">
                    <input
                      type="radio"
                      id="cod"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 h-4 w-4 accent-[var(--theme-primary)]"
                    />
                    <div className="flex-1">
                      <span className="block text-sm font-black uppercase tracking-widest text-[var(--theme-primary)]">
                        Cash on Delivery
                      </span>
                      {paymentMethod === 'cod' && (
                        <p className="mt-2 text-[11px] leading-relaxed text-[var(--theme-brown-soft)]">
                          Pay with cash upon delivery of your access pass.
                        </p>
                      )}
                    </div>
                  </label>
                  <label className="relative flex cursor-pointer items-center gap-4 rounded-2xl border border-[var(--theme-border)] p-4 transition-all hover:bg-[var(--theme-surface)]/30 has-[:checked]:border-[var(--theme-primary)] has-[:checked]:bg-[var(--theme-primary)]/[0.03]">
                    <input
                      type="radio"
                      id="icici"
                      name="payment"
                      checked={paymentMethod === 'icici'}
                      onChange={() => setPaymentMethod('icici')}
                      className="h-4 w-4 accent-[var(--theme-primary)]"
                    />
                    <div className="flex flex-1 items-center justify-between">
                      <span className="text-sm font-black uppercase tracking-widest text-[var(--theme-primary)]">
                        ICICI Secure Pay
                      </span>
                      <img
                        src="https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg"
                        alt="ICICI Bank"
                        className="h-4 opacity-70"
                      />
                    </div>
                  </label>
                </div>
                <div className="space-y-6 pt-2">
                  <p className="text-[10px] font-medium leading-relaxed text-[var(--theme-brown-soft)] text-center px-4">
                    {'Your personal data will be used to process your order and support your experience. View our '}
                    <button type="button" className="font-bold text-[var(--theme-primary)] hover:underline">
                      Privacy Policy
                    </button>
                    {' for more details.'}
                  </p>
                  <button
                    form="checkout-form"
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-4 rounded-full py-5 text-[11px] font-black uppercase tracking-[0.3em] text-white transition-all hover:shadow-[0_20px_40px_rgba(90,16,35,0.25)] hover:-translate-y-1 active:scale-[0.98] disabled:opacity-50"
                    style={{
                      background: 'linear-gradient(135deg, var(--theme-primary) 0%, var(--theme-primary-dark) 100%)',
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                        Processing Securely...
                      </>
                    ) : (
                      <>{paymentMethod === 'icici' ? 'Proceed to Secure Payment' : 'Confirm Order Details'}</>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
