import { eligibilityFade, sectionViewport } from '@/components/public/course/motion.js';
import { motion } from 'motion/react';
import { siteText } from '@/context/content.js';
export const Eligibility = ({ eligible }) => (
  <motion.section
    className="relative z-10 px-6 pt-16 pb-12 md:px-16 md:pt-16"
    variants={eligibilityFade}
    initial="hidden"
    whileInView="show"
    viewport={sectionViewport}
  >
    <style>{`
        @keyframes eligibleBlobFloat1 {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(30px, -20px, 0) scale(1.15); }
        }
        @keyframes eligibleBlobFloat2 {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-30px, 20px, 0) scale(1.1); }
        }
        .eligible-blob-1 { animation: eligibleBlobFloat1 15s ease-in-out infinite; }
        .eligible-blob-2 { animation: eligibleBlobFloat2 18s ease-in-out infinite; }
      `}</style>
    <div className="eligible-blob-1 pointer-events-none absolute top-0 -left-12 h-[32rem] w-[32rem] rounded-full bg-[var(--theme-primary)]/5 blur-[100px]" />
    <div className="eligible-blob-2 pointer-events-none absolute bottom-0 -right-12 h-[32rem] w-[32rem] rounded-full bg-[var(--theme-primary-soft)]/5 blur-[100px]" />
    <div className="mx-auto max-w-8xl">
      <div className="relative overflow-hidden rounded-[40px] border border-[var(--theme-primary)]/10 bg-white/40 p-8 md:p-14 shadow-[0_32px_80px_rgba(90,16,35,0.04)] backdrop-blur-3xl transition duration-500 hover:shadow-[0_45px_100px_rgba(90,16,35,0.08)]">
        <div className="absolute right-0 top-0 h-full w-1/3 opacity-[0.03] pointer-events-none">
          <svg viewBox="0 0 120 120" className="h-full w-full">
            <path
              d="M60 18c8 16-2 23-10 29 18 0 26 12 26 22 0 13-12 22-26 22 8-6 18-13 10-29-8 16-18 23-26 29 14 0 26-9 26-22 0-10 8-22 26-22-8-6-18-13-10-29Z"
              fill="var(--theme-primary)"
            />
          </svg>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 relative z-10">
          <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
            <div className="mb-6 inline-flex items-center gap-4 rounded-full border border-[var(--theme-border)] bg-white/95 px-5 py-2.5 shadow-[0_12px_32px_rgba(90,16,35,0.05)]">
              <span className="theme-section-note !tracking-[0.35em] text-[11px] text-[var(--theme-primary)] font-black uppercase">{siteText('course/Eligibility', 'who_can_apply')}</span>
            </div>
            <h2 className="theme-heading text-4xl md:text-5xl lg:text-6xl text-[var(--theme-text)] drop-shadow-sm">
              {siteText('course/Eligibility', 'eligible')}{' '}
              <span className="theme-heading-accent">{siteText('course/Eligibility', 'candidates')}</span>
            </h2>
            <p className="theme-subtext mt-6 text-lg md:text-xl leading-relaxed max-w-xl">{siteText('course/Eligibility', 'this_program_is_tailored_for')}</p>
          </div>
          <div className="flex flex-wrap gap-4 lg:max-w-md justify-start lg:justify-end">
            {eligible.map((item, index) => (
              <motion.span
                key={index}
                whileHover={{
                  y: -3,
                  scale: 1.02,
                }}
                className="rounded-2xl border border-[var(--theme-primary)]/15 bg-white/90 px-6 py-4 text-sm font-bold tracking-tight text-[var(--theme-brown)] shadow-[0_8px_24px_rgba(90,16,35,0.03)] hover:border-[var(--theme-primary)] hover:bg-white hover:shadow-[0_12px_32px_rgba(90,16,35,0.1)] transition-all duration-300"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </div>
  </motion.section>
);
