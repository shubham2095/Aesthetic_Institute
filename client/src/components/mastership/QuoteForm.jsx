import { ArrowRight, Mail, MessageSquare, Sparkles } from 'lucide-react';
import { whatsappLink } from '@/components/mastership/content.jsx';
export const QuoteForm = () => (
  <section id="enquire" className="py-20 bg-white relative overflow-hidden">
    <style>{`
        @keyframes quoteBgOne {
          0%, 100% { transform: translate3d(0, -50%, 0) scale(1); }
          50% { transform: translate3d(14px, -56%, 0) scale(1.06); }
        }
        @keyframes quoteBgTwo {
          0%, 100% { transform: translate3d(0, -50%, 0) scale(1); }
          50% { transform: translate3d(-14px, -44%, 0) scale(1.06); }
        }
        .quote-bg-one { animation: quoteBgOne 12s ease-in-out infinite; }
        .quote-bg-two { animation: quoteBgTwo 14s ease-in-out infinite; }
      `}</style>
    <div className="quote-bg-one absolute top-1/2 left-10 w-64 h-64 bg-[var(--theme-surface)] rounded-full blur-[100px] -translate-y-1/2 opacity-60" />
    <div className="quote-bg-two absolute top-1/2 right-10 w-48 h-48 bg-[var(--theme-primary)]/10 rounded-full blur-[80px] -translate-y-1/2 opacity-40" />
    <div className="max-w-5xl mx-auto px-6 relative z-10">
      <div className="bg-[var(--theme-surface)]/92 backdrop-blur-sm border border-[var(--theme-border)] rounded-[2rem] p-8 md:p-16 shadow-[0_24px_60px_rgba(90,16,35,0.1)] relative overflow-hidden group">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
          <div className="text-center lg:text-left space-y-4 max-w-md">
            <div className="flex items-center justify-center lg:justify-start gap-3 text-[var(--theme-primary)]">
              <Sparkles size={16} />
              <span className="theme-section-note">Professional Inquiry</span>
            </div>
            <h2 className="theme-heading text-3xl md:text-5xl">
              {'Plan Your '}
              <span className="theme-heading-accent">Mastership</span> <br />
              Journey Today
            </h2>
            <p className="theme-subtext text-sm md:text-base">
              Looking for group enrollments or customized EMI plans? Request a detailed quote tailored to your
              professional needs.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <button className="group relative bg-[var(--theme-primary)] text-[var(--theme-surface-soft)] px-10 py-5 rounded-full text-xs font-black tracking-[0.2em] uppercase overflow-hidden transition-all hover:bg-[var(--theme-primary-dark)] hover:shadow-[0_18px_40px_rgba(90,16,35,0.2)] hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3">
              <Mail size={16} className="group-hover:rotate-12 transition-transform" />
              <span>Request a Quote</span>
              <ArrowRight size={16} className="transform group-hover:translate-x-1.5 transition-transform" />
            </button>
            <a
              href={whatsappLink("Hi! I'd like a quote for group enrollment / EMI plans.")}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[var(--theme-primary)] border border-[var(--theme-border)] px-10 py-5 rounded-full text-xs font-black tracking-[0.2em] uppercase flex items-center justify-center gap-3 hover:bg-[var(--theme-surface-soft)] transition-all duration-300 hover:-translate-y-1"
            >
              <MessageSquare size={16} />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-[var(--theme-border)]/50 flex flex-wrap justify-center lg:justify-start gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)]" />
            <span className="text-[9px] font-bold tracking-widest uppercase text-[var(--theme-text)]">
              Corporate Rates Available
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)]" />
            <span className="text-[9px] font-bold tracking-widest uppercase text-[var(--theme-text)]">
              0% EMI Options
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)]" />
            <span className="text-[9px] font-bold tracking-widest uppercase text-[var(--theme-text)]">
              Global Alumni Network
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);
