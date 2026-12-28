import { ArrowRight } from 'lucide-react';
import { siteText } from '@/context/content.js';
export const QuickEnquiry = ({ courseName }) => (
  <section id="enquire" className="relative z-10 px-6 pt-6 pb-24 md:px-16 md:pb-32">
    <style>{`
        @keyframes enquiryGlowOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); opacity: 0.4; }
          50% { transform: translate3d(40px, -30px, 0) scale(1.1); opacity: 0.6; }
        }
        .enquiry-glow-1 { animation: enquiryGlowOne 14s ease-in-out infinite; }
      `}</style>
    <div className="enquiry-glow-1 pointer-events-none absolute bottom-0 left-1/4 h-[38rem] w-[38rem] rounded-full bg-[var(--theme-primary-soft)]/10 blur-[110px]" />
    <div className="mx-auto max-w-7xl relative overflow-hidden rounded-[32px] md:rounded-[48px] border border-[var(--theme-primary)]/15 bg-white/70 p-8 sm:p-12 md:p-16 lg:p-20 shadow-[0_45px_120px_rgba(90,16,35,0.12)] backdrop-blur-3xl">
      <div className="absolute left-0 top-0 h-full w-1/4 opacity-[0.04] pointer-events-none rotate-180">
        <svg viewBox="0 0 120 120" className="h-full w-full">
          <path
            d="M60 22c10 15 4 24-6 32 19 4 26 16 22 28-4 12-20 17-32 9 9-5 17-14 9-30-8 16-18 23-32 17 14-2 25-14 20-24-4-9 2-20 19-32-7-1-16-8-11-19Z"
            fill="var(--theme-primary-soft)"
          />
        </svg>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 md:gap-12 relative z-10 text-center lg:text-left">
        <div className="max-w-2xl mx-auto lg:mx-0">
          <div className="mb-6 inline-flex items-center gap-4 rounded-full border border-[var(--theme-border)] bg-white/95 px-5 py-2.5 shadow-[0_12px_32px_rgba(90,16,35,0.05)]">
            <span className="block w-8 h-px bg-[var(--theme-primary)]" />
            <span className="theme-section-note !tracking-[0.4em] text-[10px] md:text-[11px] text-[var(--theme-primary)] font-black uppercase">{siteText('course/QuickEnquiry', 'quick_enquiry')}</span>
          </div>
          <h2 className="theme-heading text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-[var(--theme-text)]">
            {siteText('course/QuickEnquiry', 'enroll_in')}{' '}
            <span className="theme-heading-accent block sm:inline">{courseName}</span>
          </h2>
          <p className="mt-6 sm:mt-7 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">{siteText('course/QuickEnquiry', 'step_into_the_future_of')}</p>
        </div>
        <div className="shrink-0 flex justify-center lg:justify-end">
          <a
            href={siteText('course/QuickEnquiry', 'href_919625243100')}
            className="bg-[var(--theme-primary)] text-white px-8 sm:px-12 md:px-14 py-4 sm:py-5 md:py-6 rounded-full font-black text-[10px] sm:text-xs md:text-sm tracking-[0.3em] shadow-[0_20px_48px_rgba(90,16,35,0.35)] transition-all hover:bg-[var(--theme-primary-dark)] hover:-translate-y-1.5 active:scale-95 flex items-center gap-4 group"
          >{siteText('course/QuickEnquiry', 'contact_us_now')}<ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1.5 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  </section>
);
