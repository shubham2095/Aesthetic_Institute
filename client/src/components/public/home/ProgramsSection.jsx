import { CourseCard } from '@/components/public/CourseCard.jsx';
import { COURSES } from '@/utils/courses.js';
import { motion } from 'motion/react';
import { siteText } from '@/context/content.js';
export const ProgramsSection = ({ coursesData = COURSES }) => {
  const r = coursesData.map((item) => ({
    title: item.course_name,
    image: item.coverImage,
    slug: item.slug,
    badge: item.badge,
    dates: item.dates,
    parentCourse: item.parentCourse,
  }));
  return (
    <section className="relative py-20 md:py-16 px-4 md:px-8 bg-linear-to-b from-[var(--theme-bg)] via-[#fff9fb] to-[var(--theme-surface)] overflow-hidden">
      <style>{`
        @keyframes courseBgFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(20px, -18px, 0) scale(1.06); }
        }
        @keyframes courseBgFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-16px, 18px, 0) scale(1.05); }
        }
        .courses-bg-one { animation: courseBgFloatOne 12s ease-in-out infinite; }
        .courses-bg-two { animation: courseBgFloatTwo 14s ease-in-out infinite; }
        .courses-leaf-one { animation: courseBgFloatOne 10s ease-in-out infinite; }
        .courses-leaf-two { animation: courseBgFloatTwo 12s ease-in-out infinite; }
      `}</style>
      <div className="courses-bg-one pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-[var(--theme-primary)]/10 blur-3xl" />
      <div className="courses-bg-two pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
      <div className="courses-leaf-one pointer-events-none absolute left-8 top-28 opacity-20">
        <svg className="h-24 w-24 text-[var(--theme-primary)]/22" viewBox="0 0 120 120" fill="none">
          <path d="M96 24C56 26 28 52 24 96c44-4 70-32 72-72Z" fill="currentColor" />
          <path d="M36 82c12-14 24-26 42-40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="courses-leaf-two pointer-events-none absolute right-12 bottom-24 opacity-20">
        <svg className="h-28 w-28 text-[var(--theme-primary-soft)]/22" viewBox="0 0 120 120" fill="none">
          <path d="M96 24C56 26 28 52 24 96c44-4 70-32 72-72Z" fill="currentColor" />
          <path d="M36 82c12-14 24-26 42-40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="max-w-8xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-16 mb-16 md:mb-20">
          <div className="text-center md:text-left w-full md:w-auto">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
              <span className="theme-section-note !tracking-[0.28em]">{siteText('home/ProgramsSection', 'educational_offerings')}</span>
            </div>
            <h2 className="theme-heading text-2xl md:text-4xl xl:text-5xl leading-[0.98] tracking-[-0.045em]">{siteText('home/ProgramsSection', 'elite_training')}{' '}<span className="theme-heading-accent">{siteText('home/ProgramsSection', 'modules')}</span>
            </h2>
          </div>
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
            className="w-full md:w-auto md:max-w-lg mt-6 md:mt-0 relative"
          >
            <div className="absolute -top-8 -left-2 md:-top-16 md:-left-8 text-[var(--theme-primary)] opacity-[0.06] pointer-events-none select-none z-0">
              <svg className="w-28 h-28 md:w-40 md:h-40" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="pl-6 border-l-[3px] border-[var(--theme-primary)] text-lg md:text-xl text-[var(--theme-text)] italic font-light leading-relaxed relative z-10">
              {siteText('home/ProgramsSection', 'transforming_practitioners_into')}{' '}
              <strong className="font-semibold text-[var(--theme-primary)]">{siteText('home/ProgramsSection', 'masters')}</strong>
              {' '}{siteText('home/ProgramsSection', 'of_aesthetic_science')}
            </p>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {r.map((item, index) => (
            <CourseCard key={index} course={item} index={index} />
          ))}
        </div>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[28px] border border-[var(--theme-border)]/70 bg-white/85 px-6 py-6 backdrop-blur-sm shadow-[0_16px_36px_rgba(25,7,13,0.08)]">
          <p className="text-[var(--theme-brown)]/70 text-[11px] tracking-[0.3em] font-bold uppercase">{siteText('home/ProgramsSection', 'need_a_custom_roadmap')}</p>
          <a
            href={siteText('home/ProgramsSection', 'href_919625243100')}
            className="inline-flex items-center gap-2 text-[var(--theme-surface-soft)] bg-[var(--theme-primary)] font-bold text-[11px] tracking-[0.24em] uppercase border border-[var(--theme-primary)] px-6 py-3 rounded-md hover:bg-[var(--theme-primary-dark)] hover:border-[var(--theme-primary-dark)] transition-all duration-300 shadow-[0_12px_28px_rgba(90,16,35,0.24)]"
          >{siteText('home/ProgramsSection', 'consult_an_advisor')}<svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};
