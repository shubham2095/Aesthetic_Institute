import { BookOpen, GraduationCap, HeartPulse, Microscope, ShieldCheck } from 'lucide-react';
import { siteText, withExtras } from '@/context/content.js';
export const Advantage = () => {
  const e = withExtras(siteText('mastership/Advantage', 'e'), [{ icon: <Microscope className="w-8 h-8" />, color: 'bg-white' }, { icon: <HeartPulse className="w-8 h-8" />, color: 'bg-[var(--theme-surface)]' }, { icon: <BookOpen className="w-8 h-8" />, color: 'bg-white' }, { icon: <GraduationCap className="w-8 h-8" />, color: 'bg-[var(--theme-surface)]' }]);
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <style>{`
        @keyframes offerBgOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -14px, 0) scale(1.06); }
        }
        @keyframes offerBgTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-14px, 16px, 0) scale(1.05); }
        }
        .offer-bg-one { animation: offerBgOne 12s ease-in-out infinite; }
        .offer-bg-two { animation: offerBgTwo 14s ease-in-out infinite; }
      `}</style>
      <div className="offer-bg-one pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full bg-[var(--theme-primary)]/8 blur-3xl" />
      <div className="offer-bg-two pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
      <div className="absolute top-2 left-6 text-[5rem] sm:text-[8rem] lg:text-[12rem] font-serif italic text-[var(--theme-primary)]/8 select-none pointer-events-none z-0">{siteText('mastership/Advantage', 'offerings')}</div>
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit space-y-8">
            <div className="space-y-4 text-center lg:text-left">
              <span className="theme-section-note">{siteText('mastership/Advantage', 'the_aii_advantage')}</span>
              <h2 className="theme-heading text-5xl md:text-6xl">
                {siteText('mastership/Advantage', 'beyond_the')}{' '}
                <br />
                <span className="theme-heading-accent text-5xl md:text-6xl">{siteText('mastership/Advantage', 'classroom')}</span>
              </h2>
            </div>
            <p className="theme-subtext text-center lg:text-left">{siteText('mastership/Advantage', 'we_provide_a_holistic_ecosystem')}</p>
            <div className="pt-6 border-t border-[var(--theme-border)] flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[var(--theme-primary)] flex items-center justify-center text-white shadow-lg">
                <ShieldCheck size={24} />
              </div>
              <p className="text-[10px] font-black tracking-[0.2em] uppercase text-[var(--theme-primary)]">
                {siteText('mastership/Advantage', 'global_accreditation')}{' '}
                <br />
                {' '}{siteText('mastership/Advantage', 'safety_first_protocol')}
              </p>
            </div>
          </div>
          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
            {e.map((item, index) => (
              <div
                key={index}
                className={`p-6 md:p-10 rounded-[1.75rem] border border-[var(--theme-border)] shadow-[0_18px_45px_rgba(25,7,13,0.07)] hover:shadow-[0_24px_60px_rgba(90,16,35,0.12)] hover:-translate-y-2 transition-all duration-500 group relative ${item.color} ${index % 2 !== 0 ? 'md:mt-12' : ''}`}
              >
                <span className="absolute top-6 right-8 text-[var(--theme-primary)]/15 font-serif text-4xl italic group-hover:text-[var(--theme-primary)]/20 transition-colors">{siteText('mastership/Advantage', '0')}{index + 1}
                </span>
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="text-[var(--theme-primary)] p-4 shrink-0 w-fit rounded-full bg-white shadow-inner group-hover:bg-[var(--theme-primary)] group-hover:text-white transition-all duration-500">
                    {item.icon}
                  </div>
                  <h3 className="theme-card-title text-[1.2rem] md:text-2xl group-hover:text-[var(--theme-primary)] transition-colors leading-tight">
                    {item.title}
                  </h3>
                </div>
                <p className="theme-card-body mb-6">{item.desc}</p>
                <div className="h-px w-12 bg-[var(--theme-border)] group-hover:w-full group-hover:bg-[var(--theme-primary)] transition-all duration-1000" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
