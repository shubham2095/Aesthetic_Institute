import { useNavigate } from 'react-router';
import { siteText } from '@/context/content.js';
export const CourseCard = ({ course, index }) => {
  const navigate = useNavigate();
  const l = course?.image || course?.coverImage || '';
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-[28px] border border-[var(--theme-border)] bg-linear-to-b from-white via-[#fff9fb] to-[var(--theme-surface)] h-full transition-[box-shadow,border-color] duration-500 hover:border-[var(--theme-primary-soft)] hover:shadow-[0_28px_60px_rgba(90,16,35,0.16)]">
      <div className="w-full h-56 sm:h-52 overflow-hidden relative shrink-0">
        <div className="absolute inset-0 bg-linear-to-t from-[var(--theme-primary)]/35 via-[var(--theme-primary)]/10 to-transparent group-hover:from-[var(--theme-primary)]/10 group-hover:via-transparent transition-colors duration-700 z-10" />
        <img loading="lazy" decoding="async"
          src={l}
          alt={course.title}
          onError={(event) => {
            event.target.src = '/uploads/home1/logo.webp';
          }}
          className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-1000 ease-out"
        />
        <div className="absolute left-4 top-4 z-20 inline-flex rounded-full border border-white/25 bg-black/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.24em] text-white backdrop-blur-md">
          {course.badge || (course.parentCourse ? `${course.parentCourse} Track` : siteText('shared/CourseCard', 'featured_course'))}
        </div>
        <div className="absolute inset-0 bg-white/40 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-20 pointer-events-none" />
      </div>
      <div className="p-5 md:p-6 flex flex-col justify-between flex-1 relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--theme-primary-soft)]/12 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent via-[var(--theme-primary)]/30 to-transparent" />
        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex rounded-full border border-[var(--theme-border)] bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]">
              {course.dates ? siteText('shared/CourseCard', 'upcoming_batch') : siteText('shared/CourseCard', 'admissions_open')}
            </span>
            <div className="relative overflow-hidden h-7 flex items-center">
              <span className="text-[var(--theme-primary)]/20 font-serif text-2xl italic transform group-hover:-translate-y-full transition-transform duration-500 flex items-center h-full">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="absolute right-0 text-[var(--theme-primary)] font-serif text-2xl italic transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out flex items-center h-full">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
          <h3 className="text-[1.45rem] md:text-[1.3rem] font-bold tracking-[-0.03em] leading-snug text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors duration-500 transform group-hover:translate-x-2">
            {course.title}
          </h3>
          {course.dates && (
            <p className="mt-2 text-xs font-bold text-[var(--theme-primary)] flex items-center gap-1.5">
              <span>📅</span>
              <span>{course.dates}</span>
            </p>
          )}
          <div className="mt-auto flex items-center justify-between pt-5 border-t border-[var(--theme-border)]/60">
            <div className="flex items-center gap-2 transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-700 ease-out">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--theme-primary)] animate-pulse" />
              <span className="text-[var(--theme-primary)] text-[10px] tracking-[0.22em] uppercase font-bold sm:inline-block">{siteText('shared/CourseCard', 'know_more')}</span>
            </div>
            <button
              onClick={() => navigate(course?.slug ? `/courses/${course.slug}` : '/courses')}
              className="bg-[var(--theme-primary)] text-[var(--theme-surface-soft)] px-5 py-2.5 rounded-md text-[11px] font-black tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[var(--theme-primary-dark)] hover:scale-105 flex items-center justify-center gap-2 cursor-pointer shadow-[0_10px_24px_rgba(90,16,35,0.22)]"
            >
              <span>{siteText('shared/CourseCard', 'view_details')}</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <div className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-r from-[var(--theme-border)] to-[var(--theme-primary)] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out z-20" />
      <div className="absolute bottom-0 right-0 w-full h-0.5 bg-linear-to-l from-[var(--theme-border)] to-[var(--theme-primary)] transform translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out z-20" />
    </div>
  );
};
