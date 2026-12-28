import { Link } from 'react-router';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
export const CartPage = () => {
  const [quantity, setQuantity] = useState(1);
  const i = 10500;
  const l = i * quantity;
  const c = () => setQuantity((u) => u + 1);
  const d = () => setQuantity((u) => Math.max(1, u - 1));
  return (
    <div className="min-h-screen bg-[var(--theme-surface)] pb-20 pt-10">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 text-center lg:text-left">
          <p className="theme-section-note mb-2">Checkout Process</p>
          <h1 className="text-4xl font-light text-[var(--theme-primary)]">
            {'Your '}
            <span className="theme-heading-accent text-5xl">Shopping Cart</span>
          </h1>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left">
              <thead className="bg-[var(--theme-surface)]/50 text-[11px] font-black uppercase tracking-[0.25em] text-[var(--theme-primary)]/70">
                <tr>
                  <th className="px-6 py-6 text-center">Image</th>
                  <th className="px-6 py-6">Product Details</th>
                  <th className="px-6 py-6">Price</th>
                  <th className="px-6 py-6 text-center">Quantity</th>
                  <th className="px-6 py-6">Subtotal</th>
                  <th className="px-6 py-6 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]/50">
                <tr className="group transition-colors hover:bg-[var(--theme-surface)]/20">
                  <td className="px-6 py-8">
                    <div className="mx-auto h-24 w-32 overflow-hidden rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)]/30 p-1">
                      <img
                        src="/Web-Site-Faccon-2024/9-595x516.jpg"
                        alt="Faccon Summit"
                        className="h-full w-full rounded-lg object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                  </td>
                  <td className="px-6 py-8">
                    <p className="theme-heading-accent text-2xl text-[var(--theme-primary)]">Faccon Summit</p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[var(--theme-brown-soft)]">
                      Exclusive Access Pass
                    </p>
                  </td>
                  <td className="px-6 py-8">
                    <p className="font-medium text-[var(--theme-brown-soft)]">₹{i.toLocaleString('en-IN')}.00</p>
                  </td>
                  <td className="px-6 py-8">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center overflow-hidden rounded-full border border-[var(--theme-border)] bg-white shadow-sm">
                        <button
                          onClick={d}
                          className="flex h-10 w-10 items-center justify-center text-[var(--theme-primary)]/40 transition hover:bg-[var(--theme-surface)] hover:text-[var(--theme-primary)]"
                        >
                          <Minus size={14} strokeWidth={3} />
                        </button>
                        <input
                          type="text"
                          readOnly
                          value={quantity}
                          className="w-12 border-x border-[var(--theme-border)] bg-transparent text-center text-sm font-black text-[var(--theme-primary)] outline-none"
                        />
                        <button
                          onClick={c}
                          className="flex h-10 w-10 items-center justify-center text-[var(--theme-primary)]/40 transition hover:bg-[var(--theme-surface)] hover:text-[var(--theme-primary)]"
                        >
                          <Plus size={14} strokeWidth={3} />
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-8">
                    <p className="text-lg font-bold text-[var(--theme-primary)]">₹{l.toLocaleString('en-IN')}.00</p>
                  </td>
                  <td className="px-6 py-8 text-center">
                    <button className="rounded-full p-2.5 text-[var(--theme-primary)]/30 transition-all hover:bg-red-50 hover:text-red-500">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-8 lg:flex-row">
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/faccon27"
              className="rounded-full bg-[var(--theme-primary)] px-8 py-4 text-[10px] font-black uppercase tracking-[0.25em] text-white transition-all hover:bg-[var(--theme-primary-dark)] hover:shadow-lg active:scale-95"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        </div>
        <div className="mt-20 flex justify-center lg:justify-end">
          <div className="w-full max-w-md">
            <div className="mb-6 flex items-baseline gap-3">
              <h2 className="theme-heading-accent text-4xl text-[var(--theme-primary)]">Cart Totals</h2>
              <div className="h-px flex-1 bg-[var(--theme-border)] opacity-50" />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-white shadow-[0_15px_40px_rgba(90,16,35,0.06)]">
              <div className="flex justify-between border-b border-[var(--theme-border)]/50 px-8 py-6">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[var(--theme-brown-soft)]">
                  Subtotal
                </span>
                <span className="font-bold text-[var(--theme-primary)]">₹{l.toLocaleString('en-IN')}.00</span>
              </div>
              <div className="flex justify-between bg-[var(--theme-surface)]/30 px-8 py-8">
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)]">
                  Grand Total
                </span>
                <div className="text-right">
                  <span className="text-3xl font-light text-[var(--theme-primary)]">₹{l.toLocaleString('en-IN')}</span>
                  <span className="ml-1 text-sm font-bold text-[var(--theme-primary)]">.00</span>
                </div>
              </div>
            </div>
            <Link
              to="/checkout"
              state={{
                total: l,
                quantity,
              }}
              className="mt-8 flex w-full items-center justify-center rounded-full py-5 text-[11px] font-black uppercase tracking-[0.3em] text-white transition-all hover:shadow-[0_20px_40px_rgba(90,16,35,0.25)] hover:-translate-y-1 active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, var(--theme-primary) 0%, var(--theme-primary-dark) 100%)',
              }}
            >
              PROCEED TO CHECKOUT
            </Link>
            <p className="mt-6 text-center text-[10px] font-medium tracking-wide text-[var(--theme-brown-soft)]">
              Prices are inclusive of all taxes and fees.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
