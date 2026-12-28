import { SectionTitle } from '@/components/public/faccon/SectionTitle.jsx';
import { SpeakerCard } from '@/components/public/faccon/SpeakerCard.jsx';
import { fadeUpSmall, stagger } from '@/components/public/faccon/motion.js';
import { motion, useInView } from 'motion/react';
import { useEffect, useRef } from 'react';
import { siteText } from '@/context/content.js';
export function Speakers({ speakers, conferenceShortName, heroTagline }) {
  const ref = useRef(null);
  const ref2 = useRef(null);
  const d = useInView(ref, {
    once: true,
    amount: 0.05,
    margin: '240px 0px 240px 0px',
  });
  useEffect(() => {
    const u = ref2.current;
    if (!u || !d) return;
    const h = window.innerWidth >= 1024 ? 4 : window.innerWidth >= 768 ? 2 : 1;
    if (speakers.length <= h) return;
    const x = Math.ceil(speakers.length / h);
    let g = 1;
    const v = () => {
      if (u) {
        u.scrollTo({
          left: g * u.clientWidth,
          behavior: 'smooth',
        });
        g = (g + 1) % x;
      }
    };
    const y = setTimeout(() => {
      v();
      const w = setInterval(v, 5e3);
      u._facconSpeakersIntervalId = w;
    }, 4e3);
    return () => {
      clearTimeout(y);
      if (u._facconSpeakersIntervalId) {
        clearInterval(u._facconSpeakersIntervalId);
        delete u._facconSpeakersIntervalId;
      }
    };
  }, [speakers.length, d]);
  return (
    <section className="faccon-band-rose relative py-16 md:py-24 px-3 md:px-4 lg:px-5">
      <SectionTitle flowers="both" />
      <div className="pointer-events-none absolute top-24 right-0 h-80 w-80 rounded-full bg-[var(--theme-text)]/[0.045] blur-3xl" />
      <div className="pointer-events-none absolute bottom-32 left-0 h-72 w-72 rounded-full bg-[var(--theme-text)]/[0.04] blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-8xl">
        <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl text-center lg:text-left mx-auto lg:mx-0">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface-soft)]/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
              <span className="block h-px w-8 bg-(--theme-text-soft)" />
              <span className="theme-section-note !tracking-[0.28em]">{siteText('faccon/Speakers', 'international_faculty_lineup')}</span>
            </div>
            <h2 className="theme-heading text-4xl uppercase leading-[0.98] tracking-[-0.045em] md:text-6xl xl:text-7xl">
              {siteText('faccon/Speakers', 'visionary')}{' '}
              <span className="theme-heading-accent normal-case">{siteText('faccon/Speakers', 'speakers')}</span>
            </h2>
          </div>
          <p className="theme-subtext max-w-xl border-l-2 border-[var(--theme-primary)] pl-5 text-[1.15rem] leading-relaxed md:text-[1.35rem] md:leading-8 lg:max-w-md lg:pb-2">
            {heroTagline}
          </p>
        </div>
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-2 w-10 bg-linear-to-r from-[var(--theme-bg)] to-transparent md:w-14"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-2 w-10 bg-linear-to-l from-[var(--theme-bg)] to-transparent md:w-14"
          />
          <div ref={ref2} className="faccon-speakers-scroll relative z-1 overflow-x-auto pb-4">
            <motion.div
              ref={ref}
              className="flex gap-6 px-3 md:gap-7 md:px-4 lg:px-5"
              variants={stagger}
              initial="hidden"
              animate={d ? 'show' : 'hidden'}
            >
              {speakers.map((item, index) => (
                <motion.div
                  key={`${item.name}-${index}`}
                  variants={fadeUpSmall}
                  whileHover={{
                    scale: 1.01,
                    transition: {
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className="group relative flex h-full basis-full flex-shrink-0 flex-col overflow-hidden rounded-[28px] border border-[var(--theme-border)] bg-linear-to-b from-[var(--theme-surface-soft)] via-[var(--theme-surface-soft)] to-[var(--theme-surface)] shadow-[0_18px_44px_rgba(25,7,13,0.08)] ring-1 ring-[var(--theme-surface-soft)]/70 transition-[box-shadow,border-color,transform] duration-500 hover:border-[var(--theme-primary)]/40 hover:shadow-[0_32px_72px_rgba(25,7,13,0.16)] md:basis-1/2 lg:basis-1/4"
                >
                  <div className="absolute inset-0 bg-[var(--theme-surface-soft)]/35 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out pointer-events-none z-20" />
                  <div className="absolute top-0 right-0 z-10 h-56 w-56 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none translate-x-1/3 -translate-y-1/3" />
                  <div className="relative z-[1] min-h-0">
                    <SpeakerCard name={item.name} imageSrc={item.image} />
                  </div>
                  <div className="relative z-[2] flex items-center justify-between border-t border-[var(--theme-border)]/60 bg-[var(--theme-surface-soft)]/90 px-5 py-4 backdrop-blur-sm md:px-6">
                    <span className="text-[10px] font-black uppercase tracking-[0.26em] text-[var(--theme-primary)]">
                      {conferenceShortName}
                      {' '}{siteText('faccon/Speakers', 'faculty')}
                    </span>
                    <span className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-2.5 py-1 font-serif text-sm italic text-[var(--theme-primary)]/80">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="absolute top-0 left-0 z-10 h-0.5 w-full origin-left scale-x-0 bg-linear-to-r from-[var(--theme-border)] to-[var(--theme-primary)] transition-transform duration-700 group-hover:scale-x-100" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
