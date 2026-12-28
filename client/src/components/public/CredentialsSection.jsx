import {
  MilestoneIconA,
  MilestoneIconB,
  MilestoneIconC,
  MilestoneIconD,
  MilestoneIconE,
} from '@/components/public/home/MilestonesSection.jsx';
import { motion } from 'motion/react';
import { siteText, withExtras } from '@/context/content.js';
export const CREDENTIALS = withExtras(siteText('shared/CredentialsSection', 'CREDENTIALS'), [{ icon: MilestoneIconA }, { icon: MilestoneIconC }, { icon: MilestoneIconD }, { icon: MilestoneIconE }, { icon: MilestoneIconB }]);
export const CredentialsSection = () => (
  <section className="pt-10 pb-16 md:pt-12 md:pb-16 bg-linear-to-b from-white via-[#fff9fb] to-[var(--theme-surface)] relative overflow-hidden">
    <style>{`
        @keyframes affBgDriftOne {
          0%, 100% { transform: translate3d(0, -50%, 0) scale(1); }
          50% { transform: translate3d(16px, -56%, 0) scale(1.08); }
        }
        @keyframes affBgDriftTwo {
          0%, 100% { transform: translate3d(-25%, 33%, 0) scale(1); }
          50% { transform: translate3d(-31%, 25%, 0) scale(1.06); }
        }
        .aff-bg-one { animation: affBgDriftOne 12s ease-in-out infinite; }
        .aff-bg-two { animation: affBgDriftTwo 14s ease-in-out infinite; }
        .aff-bloom-one { animation: affBgDriftOne 11s ease-in-out infinite; }
        .aff-bloom-two { animation: affBgDriftTwo 13s ease-in-out infinite; }
        .aff-seal:hover .aff-ring {
          transform: rotate(10deg) scale(1.04);
          opacity: 1;
        }
        .aff-seal:hover .aff-icon-wrap {
          transform: translateY(-4px) scale(1.06);
          box-shadow: 0 18px 36px rgba(90,16,35,0.14);
        }
        .aff-seal:hover .aff-icon-svg {
          color: var(--theme-primary);
          transform: scale(1.08);
        }
      `}</style>
    <motion.div
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 0.6,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 1.5,
      }}
      className="aff-bg-one absolute top-0 right-0 w-125 h-125 bg-[var(--theme-surface)] rounded-full mix-blend-multiply filter blur-3xl -translate-y-1/2 translate-x-1/3"
    />
    <div className="aff-bloom-one pointer-events-none absolute left-10 top-16 opacity-25">
      <svg className="h-24 w-24 text-[var(--theme-primary)]/18" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="9" fill="currentColor" />
        <ellipse cx="60" cy="24" rx="12" ry="22" fill="currentColor" />
        <ellipse cx="60" cy="96" rx="12" ry="22" fill="currentColor" />
        <ellipse cx="24" cy="60" rx="22" ry="12" fill="currentColor" />
        <ellipse cx="96" cy="60" rx="22" ry="12" fill="currentColor" />
      </svg>
    </div>
    <div className="aff-bloom-two pointer-events-none absolute right-16 bottom-20 opacity-20">
      <svg className="h-28 w-28 text-[var(--theme-primary-soft)]/18" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="10" fill="currentColor" />
        <ellipse cx="60" cy="22" rx="12" ry="24" fill="currentColor" />
        <ellipse cx="60" cy="98" rx="12" ry="24" fill="currentColor" />
        <ellipse cx="22" cy="60" rx="24" ry="12" fill="currentColor" />
        <ellipse cx="98" cy="60" rx="24" ry="12" fill="currentColor" />
      </svg>
    </div>
    <motion.div
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 0.6,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 1.5,
        delay: 0.3,
      }}
      className="aff-bg-two absolute bottom-0 left-0 w-100 h-100 bg-[var(--theme-surface)]/60 rounded-full mix-blend-multiply filter blur-3xl translate-y-1/3 -translate-x-1/4"
    />
    <div className="max-w-8xl mx-auto px-4 md:px-6 relative z-10">
      <div className="flex flex-col px-6 md:flex-row justify-between items-start md:items-center gap-8 md:gap-16 mb-12 md:mb-16">
        <motion.div
          initial={{
            opacity: 0,
            x: -30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            margin: '-50px',
          }}
          transition={{
            duration: 0.7,
            ease: 'easeOut',
          }}
          className="relative text-center md:text-left w-full md:w-auto"
        >
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
            <span className="theme-section-note !tracking-[0.28em]">{siteText('shared/CredentialsSection', 'international_recognition')}</span>
          </div>
          <h2 className="theme-heading text-2xl md:text-4xl xl:text-5xl uppercase leading-[0.98] tracking-[-0.045em]">
            {siteText('shared/CredentialsSection', 'global_standards')}{' '}
            <br />
            <span className="theme-heading-accent capitalize">{siteText('shared/CredentialsSection', 'our_credentials')}</span>
          </h2>
          <div className="absolute -left-6 top-2 w-1 h-20 bg-[var(--theme-primary)] hidden lg:block rounded-r-md" />
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            x: 30,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            margin: '-50px',
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: 'easeOut',
          }}
          className="w-full md:w-auto md:max-w-lg mt-10 md:mt-0 relative"
        >
          <div className="absolute -top-8 -left-2 md:-top-16 md:-left-8 text-[var(--theme-primary)] opacity-[0.06] pointer-events-none select-none z-0">
            <svg className="w-28 h-28 md:w-40 md:h-40" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>
          <p className="pl-6 border-l-[3px] border-[var(--theme-primary)] text-lg md:text-xl text-[var(--theme-text)] italic font-light leading-relaxed relative z-10">
            {siteText('shared/CredentialsSection', 'ensuring_clinical')}{' '}
            <strong className="font-semibold text-[var(--theme-primary)]">{siteText('shared/CredentialsSection', 'excellence')}</strong>
            {' '}{siteText('shared/CredentialsSection', 'through_international_and_national_accre')}
          </p>
        </motion.div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 xl:gap-6">
        {CREDENTIALS.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: '-50px',
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
              className="aff-seal group relative rounded-full border border-[var(--theme-border)] bg-white/90 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_50px_rgba(25,7,13,0.10)] cursor-default overflow-hidden"
            >
              <div className="aff-ring pointer-events-none absolute inset-3 rounded-full border border-dashed border-[var(--theme-primary)]/30 opacity-70 transition-all duration-500" />
              <div className="flex flex-col items-center text-center justify-center min-h-[260px]">
                <div className="aff-icon-wrap relative mb-5 w-18 h-18 rounded-full border border-[var(--theme-border)] bg-linear-to-b from-white to-[#f9eef2] flex items-center justify-center text-[var(--theme-primary)] transition-all duration-300 shadow-[0_12px_28px_rgba(90,16,35,0.08)]">
                  <Icon className="aff-icon-svg relative z-10 w-6 h-6 transition-all duration-300" strokeWidth={2} />
                </div>
                <span className="mb-4 font-[Fraunces] text-4xl font-light italic text-[var(--theme-primary)]/18 leading-none transition-colors duration-300 group-hover:text-[var(--theme-primary)]">{siteText('shared/CredentialsSection', '0')}{index + 1}
                </span>
                <h3 className="mb-3 text-[1.35rem] md:text-[1.5rem] font-bold tracking-[-0.01em] leading-tight text-[var(--theme-text)]">
                  {item.name}
                </h3>
                <p className="max-w-[210px] text-[1rem] md:text-[1.08rem] font-medium leading-7 text-[var(--theme-brown-soft)]">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
