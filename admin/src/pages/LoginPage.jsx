import { useState } from 'react';
import { Navigate } from 'react-router';
import { useAuth } from '../auth';

export function LoginPage() {
  const { isSignedIn, signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isSignedIn) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await signIn(email, password);
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-screen w-full flex bg-white font-sans overflow-hidden fixed inset-0 select-none">
      {/* Left Side - Institutional Branding Section */}
      <div className="hidden lg:flex lg:w-[100%] xl:w-[60%] relative overflow-hidden bg-[#050811]">
        {/* Advanced Medical Mesh Gradient */}
        <div className="absolute top-[-20%] left-[-10%] w-[100%] h-[100%] bg-primary/15 rounded-full blur-[140px] animate-pulse pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[80%] h-[80%] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>

        <div className="relative z-10 w-full p-20 flex flex-col justify-between h-full items-center">
          {/* Top Brand Tag */}
          <div className="w-full flex justify-start items-center gap-4 opacity-60">
            <div className="h-[1px] w-12 bg-white/20"></div>
            <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.5em]">Institutional Systems</p>
          </div>

          {/* Central Epic Identity Section */}
          <div className="relative w-full flex flex-col items-center justify-center -mt-12 group">
            {/* Dynamic Glow Layer */}
            <div className="absolute w-[400px] h-[400px] bg-primary/20 blur-[150px] rounded-full scale-100 group-hover:scale-125 transition-transform duration-1000 ease-in-out"></div>

            {/* The Official Logo - Larger & Styled */}
            <div className="relative px-12 py-10 rounded-[3rem] bg-white/5 backdrop-blur-3xl border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.5)] transform transition-all group-hover:translate-y-[-10px] duration-700 overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}logo.webp`}
                alt="Aesthetic Institute of India"
                className="h-24 w-auto object-contain invert brightness-[200%] contrast-[150%] opacity-90 group-hover:opacity-100 transition-opacity"
              />
              {/* Subtle scanning light effect */}
              <div className="absolute top-0 left-0 w-full h-[200%] bg-gradient-to-b from-transparent via-white/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-[2000ms] ease-in-out"></div>
            </div>

            <div className="mt-12 text-center">
              <h2 className="text-3xl font-light text-white tracking-[0.15em] uppercase opacity-90">
                <span className="font-extrabold text-primary">ADMIN</span> CONTROL
              </h2>
              <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto mt-4"></div>
              <p className="text-white/30 text-xs font-bold mt-6 uppercase tracking-[0.4em] italic">Excellence in Aesthetics Education</p>
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="w-full flex items-center justify-between text-white/20 text-[10px] font-black uppercase tracking-[0.3em]">
            <div className="flex gap-8">
              <span className="hover:text-primary transition-colors cursor-pointer">Security Protocols</span>
              <span className="hover:text-primary transition-colors cursor-pointer">Connectivity</span>
            </div>
            <span>© 2026 ASI Medical Intelligence</span>
          </div>
        </div>
      </div>

      {/* Right Side - Clean Global Auth Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-12 xl:p-24 relative bg-slate-50 h-screen overflow-hidden">
        <div className="w-full max-w-md space-y-10 relative z-10">
          <div className="text-center lg:text-left mb-2">
            <h3 className="text-4xl font-extrabold text-slate-900 tracking-tighter mb-4">Welcome back.</h3>
            <div className="flex items-center gap-3">
              <div className="w-8 h-[2px] bg-primary"></div>
              <p className="text-slate-500 text-sm font-semibold italic">Identity Verification Required</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { id: 'email', label: 'Email address', type: 'email', value: email, set: setEmail, auto: 'username' },
              { id: 'password', label: 'Password', type: 'password', value: password, set: setPassword, auto: 'current-password' },
            ].map((field) => (
              <label key={field.id} className="block">
                <span className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">{field.label}</span>
                <input
                  type={field.type}
                  required
                  autoComplete={field.auto}
                  value={field.value}
                  onChange={(e) => field.set(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white p-4 h-14 font-medium outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </label>
            ))}
            {error && <p role="alert" className="text-sm font-semibold text-rose-600">{error}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl h-14 shadow-xl shadow-primary/25 transition-all font-bold text-sm uppercase tracking-widest disabled:opacity-60"
            >
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="text-center">
            <p className="text-[10px] text-slate-300 font-black uppercase tracking-[0.3em]">
              Gateway Secured by <span className="text-slate-500">Enterprise Encryption</span>
            </p>
          </div>
        </div>

        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] -ml-48 -mb-48 pointer-events-none"></div>
      </div>
    </div >
  );
}
