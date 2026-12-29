import { AnimatePresence, motion } from 'motion/react';
import { SectionTitle } from '@/components/public/faccon/SectionTitle.jsx';
import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { siteText } from '@/context/content.js';
export function FacconLegacy({ data }) {
  const [activeIndex, setActiveIndex] = useState(data.length - 1);
  return (
    <section className="faccon-band-plain relative overflow-hidden py-16 md:py-24 px-3 md:px-4 lg:px-5">
      <SectionTitle flowers="none" />
      <div className="relative z-10 mx-auto w-full max-w-8xl">
        <div className="mb-12 text-center md:mb-16 lg:mb-20">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface-soft)]/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
            <Sparkles size={14} className="text-[var(--theme-primary)] animate-pulse" />
            <span className="theme-section-note !tracking-[0.28em]">{siteText('faccon/Legacy', 'faccon_legacy')}</span>
          </div>
          <h2 className="theme-heading text-4xl uppercase leading-[0.98] tracking-[-0.045em] md:text-6xl xl:text-7xl">
            {siteText('faccon/Legacy', 'event')}{' '}
            <span className="theme-heading-accent normal-case italic text-[var(--theme-primary)]">{siteText('faccon/Legacy', 'highlights')}</span>
          </h2>
          <div className="mt-10 flex justify-center gap-3">
            {data.map((item, index) => (
              <button
                key={item.year}
                onClick={() => setActiveIndex(index)}
                className={`relative px-8 py-3 text-xs font-black uppercase tracking-[0.25em] transition-all duration-500 rounded-full border shadow-sm ${activeIndex === index ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)] text-[#110204] shadow-[0_10px_25px_rgba(212,175,55,0.3)]' : 'border-[var(--theme-border)] text-[var(--theme-text)] hover:border-[var(--theme-primary)]/40 bg-white/5 backdrop-blur-sm'}`}
              >
                {item.year}
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{
              opacity: 0,
              scale: 0.98,
              y: 10,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 1.02,
              y: -10,
            }}
            transition={{
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 md:gap-6"
          >
            {data[activeIndex].images.map((item, index) => (
              <motion.div
                key={`${activeIndex}-${item}`}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.03,
                }}
                whileHover={{
                  y: -8,
                  transition: {
                    duration: 0.3,
                    ease: 'easeOut',
                  },
                }}
                className="break-inside-avoid-column mb-4 md:mb-6 group relative overflow-hidden rounded-[24px] border border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-[0_18px_44px_rgba(0,0,0,0.1)] transition-all duration-500 hover:border-[var(--theme-primary)]/40 hover:shadow-[0_35px_75px_rgba(0,0,0,0.25)]"
              >
                <div className="absolute inset-0 bg-linear-to-tr from-[var(--theme-primary)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <img
                  src={`/uploads/${data[activeIndex].folder}/${item}`}
                  alt={`Faccon ${data[activeIndex].year} ${index + 1}`}
                  className="w-full h-auto object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
