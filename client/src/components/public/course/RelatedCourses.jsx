import { CourseCard } from '@/components/public/CourseCard.jsx';
import { motion } from 'motion/react';
import { siteText } from '@/context/content.js';
export const RelatedCourses = ({ currentCourseSlug, coursesData = [] }) => {
  const i = coursesData
    .filter((item) => item.slug !== currentCourseSlug)
    .slice(0, 4)
    .map((item) => ({
      title: item.course_name,
      image: item.coverImage,
      slug: item.slug,
    }));
  return i.length === 0 ? null : (
    <section className="relative py-16 px-5 md:px-12 bg-linear-to-b from-transparent to-[var(--theme-surface-soft)]/30 overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-[var(--theme-primary)]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-[var(--theme-primary-soft)]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-8xl mx-auto relative z-10">
        <div className="flex flex-col px-6 md:flex-row justify-between items-start md:items-center gap-8 md:gap-16 mb-16 md:mb-20">
          <motion.div
            initial={{
              opacity: 0,
              x: -20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
            }}
            className="text-center md:text-left w-full md:w-auto"
          >
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
              <span className="block w-8 h-px bg-[var(--theme-primary)]" />
              <span className="theme-section-note !tracking-[0.28em]">{siteText('course/RelatedCourses', 'discover_more')}</span>
            </div>
            <h2 className="theme-heading text-4xl md:text-5xl lg:text-6xl leading-[1.1]">
              {siteText('course/RelatedCourses', 'explore_other')}{' '}
              <br />
              <span className="theme-heading-accent">{siteText('course/RelatedCourses', 'elite_programs')}</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{
              opacity: 0,
              x: 20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
            className="w-full md:w-auto md:max-w-lg mt-6 md:mt-0 relative"
          >
            <div className="absolute -top-8 -left-2 md:-top-16 md:-left-8 text-[var(--theme-primary)] opacity-[0.06] pointer-events-none select-none z-0">
              <svg className="w-28 h-28 md:w-40 md:h-40" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="pl-6 border-l-[3px] border-[var(--theme-primary)] text-lg md:text-xl text-[var(--theme-text)] italic font-light leading-relaxed relative z-10">
              {siteText('course/RelatedCourses', 'broaden_your_expertise_with_our')}{' '}
              <strong className="font-semibold text-[var(--theme-primary)]">{siteText('course/RelatedCourses', 'modules')}</strong>."
            </p>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {i.map((item, index) => (
            <motion.div
              key={item.slug}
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
                duration: 0.5,
                delay: index * 0.1,
              }}
            >
              <CourseCard course={item} index={index} />
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <a
            href="/courses"
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white border border-[var(--theme-border)] rounded-full text-[var(--theme-primary)] font-bold text-xs uppercase tracking-[0.3em] transition-all duration-300 hover:border-[var(--theme-primary)] hover:shadow-[0_20px_40px_rgba(90,16,35,0.12)] overflow-hidden"
          >
            <span className="relative z-10">{siteText('course/RelatedCourses', 'view_all_courses')}</span>
            <svg
              className="w-4 h-4 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            <div className="absolute inset-0 bg-[var(--theme-primary)]/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
        </div>
      </div>
    </section>
  );
};
