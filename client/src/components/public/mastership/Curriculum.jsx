import { ArrowRight, Check } from 'lucide-react';
import { fadeUp } from '@/components/public/faccon/motion.js';
import { motion } from 'motion/react';
import { viewportOnce } from '@/components/public/mastership/content.jsx';
import { siteText } from '@/context/content.js';
export const CurriculumHighlights = () => {
  const e = siteText('mastership/Curriculum', 'e');
  const r = siteText('mastership/Curriculum', 'r');
  return (
    <motion.section
      className="px-5 md:px-12"
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      <div className="mx-auto max-w-8xl">
        <div className="rounded-[28px] border border-[var(--theme-border)] bg-white/90 p-6 md:p-10 shadow-[0_24px_60px_rgba(90,16,35,0.06)] relative overflow-hidden backdrop-blur-sm">
          <div className="pointer-events-none absolute -left-10 -top-10 h-72 w-72 rounded-full bg-[var(--theme-primary)]/10 blur-3xl opacity-60" />
          <div className="pointer-events-none absolute -right-16 top-24 h-80 w-80 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl opacity-60" />
          <div className="relative z-10 grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-center lg:text-left text-[10px] font-black uppercase tracking-[0.35em] text-[var(--theme-primary)]">{siteText('mastership/Curriculum', 'beyond_the_classroom')}</p>
              <h2 className="theme-heading mt-4 text-5xl md:text-6xl text-center lg:text-left">{siteText('mastership/Curriculum', 'beyond_the_classroom_and')}{' '}<span className="theme-heading-accent">{siteText('mastership/Curriculum', 'curriculum_highlights')}</span>
              </h2>
              <p className="theme-subtext mt-6 text-[0.95rem] md:text-[1.05rem] text-center lg:text-left">{siteText('mastership/Curriculum', 'faccon_aligned_learning_outcomes_that')}</p>
              <div className="mt-8 space-y-3">
                {e.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] border border-[var(--theme-primary)]/20">
                      <Check className="h-4 w-4" />
                    </span>
                    <p className="text-[1.08rem] leading-relaxed text-[var(--theme-brown-soft)]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[24px] border border-[var(--theme-border)] bg-white p-6 md:p-8 shadow-[0_16px_40px_rgba(90,16,35,0.06)]">
              <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[var(--theme-primary)]">{siteText('mastership/Curriculum', 'curriculum_highlights')}</p>
              <ul className="mt-6 space-y-4">
                {r.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--theme-primary)]" />
                    <span className="text-[1.02rem] leading-relaxed text-[var(--theme-brown-soft)]">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#enquire"
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--theme-primary)] px-7 py-3 text-[11px] font-black uppercase tracking-[0.22em] text-white transition hover:bg-[var(--theme-primary-dark)]"
                >{siteText('mastership/Curriculum', 'request_brochure')}<ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={siteText('mastership/Curriculum', 'href_919625243100')}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--theme-border)] bg-white px-7 py-3 text-[11px] font-black uppercase tracking-[0.22em] text-[var(--theme-primary)] transition hover:border-[var(--theme-primary-soft)] hover:text-[var(--theme-primary-soft)]"
                >{siteText('mastership/Curriculum', 'talk_to_advisor')}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
