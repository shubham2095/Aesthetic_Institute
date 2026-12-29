import { motion } from 'motion/react';
import { syllabusFade, syllabusViewport } from '@/components/public/course/motion.js';
import { siteText } from '@/context/content.js';
export const CourseSyllabus = ({ curriculum }) => (
  <motion.section
    className="relative z-10 px-6 py-16 md:px-16 md:pb-32"
    variants={syllabusFade}
    initial="hidden"
    whileInView="show"
    viewport={syllabusViewport}
  >
    <div className="mx-auto max-w-8xl">
      <div className="mx-auto mb-16 max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-4 rounded-full border border-[var(--theme-border)] bg-white px-5 py-2.5 shadow-[0_12px_32px_rgba(90,16,35,0.05)]">
          <span className="theme-section-note !tracking-[0.35em] text-[11px] text-[var(--theme-primary)] font-black uppercase">{siteText('course/Syllabus', 'course_syllabus')}</span>
        </div>
        <h2 className="theme-heading text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight mt-3">
          {siteText('course/Syllabus', 'curriculum')}{' '}
          <span className="theme-heading-accent">{siteText('course/Syllabus', 'modules')}</span>
        </h2>
        <p className="theme-subtext mt-7 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">{siteText('course/Syllabus', 'a_comprehensive_journey_from_theoretical')}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {curriculum.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{
              opacity: 0,
              y: 20,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              delay: index * 0.1,
            }}
            className="group relative h-full overflow-hidden flex flex-col rounded-[48px] border border-[var(--theme-primary)]/10 bg-white/60 p-3 shadow-[0_24px_64px_rgba(90,16,35,0.05)] backdrop-blur-3xl transition-all duration-700 hover:-translate-y-3 hover:bg-white hover:border-[var(--theme-primary)]/20 hover:shadow-[0_45px_100px_rgba(90,16,35,0.12)]"
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-[1200ms] ease-out z-0 pointer-events-none rounded-[48px]" />
            <div className="relative z-10 flex flex-col h-full flex-1">
              <div className="relative h-64 md:h-72 w-full overflow-hidden rounded-[38px] border border-white/80 bg-white shadow-inner">
                <img loading="lazy" decoding="async"
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 left-4 inline-flex rounded-full border border-white/60 bg-white/90 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)] shadow-sm">
                  {siteText('course/Syllabus', 'module')}{' '}
                  {index + 1}
                </div>
              </div>
              <div className="px-6 py-4 md:px-8 flex flex-col flex-1">
                <h3 className="theme-card-title text-xl md:text-[1.35rem] leading-snug tracking-tight text-[var(--theme-text)] decoration-[var(--theme-primary)]/20 group-hover:underline underline-offset-8 transition-all">
                  {item.title}
                </h3>
                {Array.isArray(item.subTopics) && item.subTopics.length > 0 && (
                  <ul className="mt-4 space-y-2.5 border-t border-[var(--theme-border)] pt-4">
                    {item.subTopics.map((item2, index2) => (
                      <li
                        key={index2}
                        className="flex items-start gap-2.5 text-sm md:text-[0.95rem] leading-snug text-[var(--theme-brown-soft)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--theme-primary)]/50" />
                        <span>{item2}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.section>
);
