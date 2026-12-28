import { CircleCheckBig, CircleX, LoaderCircle } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { getPaymentStatus } from '@/lib/checkout.js';
import { useEffect, useState } from 'react';
export const PaymentResultPage = () => {
  const { txnNo } = useParams();
  const [status, setStatus] = useState('loading');
  const [payment, setPayment] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  useEffect(() => {
    let p;
    const h = async () => {
      try {
        const x = await getPaymentStatus(txnNo);
        if (x.success && x.data) {
          const v = (x.data.status || 'Initiated').toLowerCase();
          setStatus(v);
          setPayment(x.data);
          if (v !== 'initiated') {
            clearInterval(p);
          }
        } else throw new Error(x.message || 'Unable to fetch payment status');
      } catch (error) {
        setErrorMessage(error.message);
        setStatus('failed');
        clearInterval(p);
      }
    };
    h();
    p = setInterval(h, 5e3);
    return () => clearInterval(p);
  }, [txnNo]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fcf9f6] px-4 py-20">
      <div className="w-full max-w-md rounded-3xl border border-[#e5dcd3] bg-white p-10 text-center shadow-xl">
        {status === 'loading' || status === 'initiated' ? (
          <div className="space-y-6">
            <LoaderCircle className="mx-auto h-16 w-16 animate-spin text-[#c29a83]" />
            <h2 className="font-serif text-3xl font-bold italic text-[#3b0c18]">
              {status === 'loading' ? 'Verifying Payment...' : 'Processing Payment...'}
            </h2>
            <p className="text-sm text-[#3b0c18]/60">
              Please do not refresh the page or close the window.
              {status !== 'loading' && (
                <span className="block mt-2 font-bold uppercase tracking-wider text-[#c29a83]">{status}</span>
              )}
            </p>
          </div>
        ) : status === 'success' ? (
          <div className="space-y-6">
            <CircleCheckBig className="mx-auto h-16 w-16 text-green-500" />
            <h2 className="font-serif text-3xl font-bold italic text-[#3b0c18]">Payment Successful 🎉</h2>
            <p className="text-sm text-[#3b0c18]/60">
              Your enrollment has been confirmed. A confirmation email has been sent to your address.
            </p>
            <div className="rounded-xl bg-[#fdfbf9] p-4 text-left text-xs text-[#3b0c18]/80">
              <p className="mb-1">
                <strong>Transaction ID:</strong> {txnNo}
              </p>
              <p>
                <strong>Amount:</strong>
                {' ₹'}
                {payment?.amount?.toLocaleString('en-IN')}
              </p>
            </div>
            <Link
              to="/"
              className="mt-8 block w-full rounded-md bg-[#c29a83] py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white transition hover:bg-[#b08b75]"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            <CircleX className="mx-auto h-16 w-16 text-red-500" />
            <h2 className="font-serif text-3xl font-bold italic text-[#3b0c18]">Payment Failed ❌</h2>
            <p className="text-sm text-[#3b0c18]/60">{errorMessage || 'Something went wrong with your transaction.'}</p>
            <Link
              to="/cart"
              className="mt-8 block w-full rounded-md bg-[#c29a83] py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white transition hover:bg-[#b08b75]"
            >
              Try Again
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
