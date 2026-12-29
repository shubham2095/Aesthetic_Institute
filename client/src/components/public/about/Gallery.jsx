import { Sparkles } from 'lucide-react';
import { siteText } from '@/context/content.js';
export const Gallery = () => {
  const e = siteText('about/Gallery', 'e');
  return (
    <section className="relative py-16 bg-(--theme-bg) overflow-hidden">
      <style>{`
                @keyframes aboutBgFloatOne {
                  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
                  50% { transform: translate3d(16px, -18px, 0) scale(1.06); }
                }
                @keyframes aboutBgFloatTwo {
                  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
                  50% { transform: translate3d(-18px, 14px, 0) scale(1.05); }
                }
                .about-bg-one { animation: aboutBgFloatOne 11s ease-in-out infinite; }
                .about-bg-two { animation: aboutBgFloatTwo 13s ease-in-out infinite; }
            `}</style>
      <div className="about-bg-one pointer-events-none absolute -top-20 -right-16 h-72 w-72 rounded-full bg-(--theme-primary)/10 blur-3xl" />
      <div className="about-bg-two pointer-events-none absolute -bottom-20 -left-16 h-80 w-80 rounded-full bg-(--theme-primary-soft)/10 blur-3xl" />
      <div className="max-w-8xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-(--theme-border) bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
            <Sparkles size={14} className="text-(--theme-primary) animate-pulse" />
            <p className="theme-section-note tracking-[0.28em]!">{siteText('about/Gallery', 'visual_journey')}</p>
          </div>
          <h2 className="theme-heading text-2xl md:text-5xl xl:text-6xl leading-[0.98] tracking-[-0.045em]">
            {siteText('about/Gallery', 'our_training')}{' '}
            <span className="font-serif italic text-(--theme-primary-soft)">{siteText('about/Gallery', 'gallery')}</span>
          </h2>
          <p className="mt-6 text-(--theme-brown-soft) font-serif italic text-lg max-w-xl mx-auto leading-relaxed">{siteText('about/Gallery', 'experience_the_dedication_precision_and')}</p>
        </div>
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 md:gap-6">
          {e.map((item, index) => (
            <div
              key={index}
              className="break-inside-avoid-column mb-4 md:mb-6 group relative overflow-hidden rounded-[20px] border-[6px] border-white shadow-[0_15px_40px_rgba(0,0,0,0.06)] transition-all duration-500 hover:shadow-2xl hover:border-(--theme-primary)/20 hover:-translate-y-1"
            >
              <img loading="lazy" decoding="async"
                src={item}
                alt={`Training session ${index + 1}`}
                className="w-full h-auto object-cover transform scale-100 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
