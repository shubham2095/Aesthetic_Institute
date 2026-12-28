import { CircleCheck, CircleX, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
export const PaymentStatusPopup = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [status, setStatus] = useState(null);
  const [txnId, setTxnId] = useState(null);
  useEffect(() => {
    const g = new URLSearchParams(location.search);
    const v = g.get('status');
    const y = g.get('txn');
    if (v && location.pathname === '/payment-status') {
      setStatus(v);
      setTxnId(y);
      setIsVisible(true);
    }
  }, [location]);
  const h = () => {
    setIsVisible(false);
    navigate('/');
  };
  if (!isVisible) return null;
  const x = status?.toLowerCase() === 'success';
  return (
    <div
      className="fixed inset-0 z-9999 flex items-center justify-center p-4"
      style={{
        background: 'rgba(30, 6, 14, 0.72)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        animation: 'fadeIn 0.25s ease',
      }}
    >
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(28px) scale(0.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
      `}</style>
      <div
        className="relative w-full max-w-md bg-white rounded-3xl shadow-[0_40px_80px_-12px_rgba(90,16,35,0.28)] overflow-hidden"
        style={{
          animation: 'slideUp 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <button
          onClick={h}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-[#3b0c18]/50 hover:bg-[#3b0c18]/5 hover:text-[#3b0c18] transition-all z-10"
        >
          <X size={20} />
        </button>
        <div className="p-8 text-center">
          {x ? (
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-2">
                <CircleCheck size={40} className="text-green-500" strokeWidth={2} />
              </div>
              <h3 className="text-3xl font-serif font-bold italic text-[#3b0c18]">Payment Successful</h3>
              <p className="text-sm text-[#3b0c18]/70 px-4">
                Your payment has been completed successfully. We have received your order.
              </p>
              {txnId && (
                <div className="bg-[#fcf9f6] px-6 py-3 rounded-xl border border-[#e5dcd3] mt-2 w-full text-left">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#3b0c18]/50 mb-1">
                    Transaction ID
                  </p>
                  <p className="text-sm font-medium text-[#3b0c18]">{txnId}</p>
                </div>
              )}
              <button
                onClick={h}
                className="mt-6 w-full rounded-xl bg-[#c29a83] py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white transition hover:bg-[#b08b75]"
              >
                Continue to Site
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center mb-2">
                <CircleX size={40} className="text-red-500" strokeWidth={2} />
              </div>
              <h3 className="text-3xl font-serif font-bold italic text-[#3b0c18]">Payment Failed</h3>
              <p className="text-sm text-[#3b0c18]/70 px-4">
                Unfortunately, your payment could not be processed. Please try again or use a different payment method.
              </p>
              {txnId && (
                <div className="bg-[#fcf9f6] px-6 py-3 rounded-xl border border-[#e5dcd3] mt-2 w-full text-left">
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#3b0c18]/50 mb-1">
                    Transaction ID
                  </p>
                  <p className="text-sm font-medium text-[#3b0c18]">{txnId}</p>
                </div>
              )}
              <div className="flex gap-3 w-full mt-6">
                <button
                  onClick={h}
                  className="flex-1 rounded-xl border border-[#e5dcd3] bg-white py-4 text-[11px] font-black uppercase tracking-[0.2em] text-[#3b0c18] transition hover:bg-[#fcf9f6]"
                >
                  Dismiss
                </button>
                <button
                  onClick={() => {
                    setIsVisible(false);
                    navigate('/cart');
                  }}
                  className="flex-1 rounded-xl bg-[#c29a83] py-4 text-[11px] font-black uppercase tracking-[0.2em] text-white transition hover:bg-[#b08b75]"
                >
                  Try Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
