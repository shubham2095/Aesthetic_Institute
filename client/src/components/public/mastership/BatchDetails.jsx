import { ArrowRight, Calendar, Clock, Download, Sparkles } from 'lucide-react';
import { useEnrollModal } from '@/context/EnrollModal.jsx';
import { siteText } from '@/context/content.js';
export const BatchDetails = () => {
  const { openEnrollModal } = useEnrollModal();
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <style>{`
        @keyframes batchBgFloat {
          0%, 100% { transform: translate3d(-50%, -50%, 0) scale(1); }
          50% { transform: translate3d(-44%, -56%, 0) scale(1.08); }
        }
        .batch-bg-float { animation: batchBgFloat 13s ease-in-out infinite; }
      `}</style>
      <div className="batch-bg-float absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-[var(--theme-surface)] rounded-full blur-[120px] opacity-60 -z-10" />
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="relative bg-white/94 backdrop-blur-sm border border-[var(--theme-border)] rounded-[2rem] p-8 md:p-16 shadow-[0_30px_60px_-15px_rgba(90,16,35,0.1)] text-center space-y-10 group overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[var(--theme-primary)] to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-1000" />
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-[var(--theme-primary)]">
              <Sparkles size={16} className="animate-pulse" />
              <span className="theme-section-note">{siteText('mastership/BatchDetails', 'join_the_next_cohort')}</span>
            </div>
            <h2 className="theme-heading text-3xl md:text-5xl">
              {siteText('mastership/BatchDetails', 'upcoming')}{' '}
              <span className="theme-heading-accent">{siteText('mastership/BatchDetails', 'batch_details')}</span>
            </h2>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-5 group/item">
              <div className="p-4 rounded-full bg-[var(--theme-surface)] text-[var(--theme-primary)] group-hover/item:bg-[var(--theme-primary)] group-hover/item:text-white transition-all duration-500">
                <Calendar size={24} strokeWidth={1.5} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold tracking-widest text-[var(--theme-brown-soft)]/70 uppercase">{siteText('mastership/BatchDetails', 'next_batch_starts')}</p>
                <p className="text-2xl font-serif italic text-[var(--theme-primary)]">{siteText('mastership/BatchDetails', 'coming_soon')}</p>
              </div>
            </div>
            <div className="h-px w-12 md:h-12 md:w-px bg-[var(--theme-border)] hidden sm:block" />
            <div className="flex items-center gap-5 group/item">
              <div className="p-4 rounded-full bg-[var(--theme-surface)] text-[var(--theme-primary)] group-hover/item:bg-[var(--theme-primary)] group-hover/item:text-white transition-all duration-500">
                <Clock size={24} strokeWidth={1.5} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-bold tracking-widest text-[var(--theme-brown-soft)]/70 uppercase">{siteText('mastership/BatchDetails', 'availability')}</p>
                <p className="text-lg text-[var(--theme-brown-soft)] font-light">{siteText('mastership/BatchDetails', 'limited_seats_available')}</p>
              </div>
            </div>
          </div>
          <p className="theme-subtext max-w-lg mx-auto text-base">{siteText('mastership/BatchDetails', 'enroll_early_to_secure_your')}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <button
              onClick={openEnrollModal}
              className="w-full sm:w-auto bg-[var(--theme-primary)] text-[var(--theme-surface-soft)] px-12 py-5 rounded-full text-xs font-black tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[var(--theme-primary-dark)] hover:shadow-2xl hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
            >{siteText('mastership/BatchDetails', 'enroll_now')}<ArrowRight size={16} />
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-3 text-[var(--theme-text)] font-bold text-xs tracking-widest uppercase border-b-2 border-[var(--theme-border)] hover:border-[var(--theme-primary)] pb-1 transition-all">
              <Download size={16} className="text-[var(--theme-primary)]" />{siteText('mastership/BatchDetails', 'download_brochure')}</button>
          </div>
          <div className="absolute bottom-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <h4 className="text-6xl font-black text-[var(--theme-primary)] italic">{siteText('mastership/BatchDetails', 'aii')}</h4>
          </div>
        </div>
      </div>
    </section>
  );
};
