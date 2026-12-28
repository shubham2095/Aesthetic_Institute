import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { CourseCard } from '@/components/public/CourseCard.jsx';
import { CourseHero } from '@/components/public/course/CourseHero.jsx';
import { CourseSyllabus } from '@/components/public/course/Syllabus.jsx';
import { CurriculumHighlights } from '@/components/public/mastership/Curriculum.jsx';
import { Eligibility } from '@/components/public/course/Eligibility.jsx';
import { COURSES } from '@/utils/courses.js';
import { Link, useParams } from 'react-router';
import { QuickEnquiry } from '@/components/public/course/QuickEnquiry.jsx';
import { RelatedCourses } from '@/components/public/course/RelatedCourses.jsx';
import { useEffect, useMemo } from 'react';
import { siteText } from '@/context/content.js';
export const CourseDetailPage = ({ coursesData = COURSES, coursesLoading = false, coursesError = '' }) => {
  const { courseSlug } = useParams();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [courseSlug]);
  const c = useMemo(() => coursesData.find((item) => item.slug === courseSlug), [coursesData, courseSlug]);
  if (coursesLoading)
    return (
      <main className="min-h-[60vh] bg-[var(--theme-bg)] text-[var(--theme-text)] flex items-center justify-center px-6">
        <div className="rounded-[40px] border border-[var(--theme-border)] bg-white/80 p-12 shadow-[0_32px_80px_rgba(90,16,35,0.08)] backdrop-blur-3xl text-center">
          <div className="w-16 h-16 border-4 border-[var(--theme-primary)]/20 border-t-[var(--theme-primary)] rounded-full animate-spin mx-auto mb-6" />
          <p className="theme-heading text-2xl font-bold">{siteText('pages/CourseDetail', 'loading_excellence')}</p>
        </div>
      </main>
    );
  if (!c)
    return (
      <main className="min-h-[60vh] bg-[var(--theme-bg)] text-[var(--theme-text)] flex items-center justify-center px-6">
        <div className="max-w-xl w-full rounded-[48px] border border-[var(--theme-border)] bg-white/90 p-10 md:p-14 shadow-[0_45px_100px_rgba(90,16,35,0.1)] backdrop-blur-3xl text-center">
          <p className="theme-section-note tracking-[0.4em] mb-4">{siteText('pages/CourseDetail', 'discovery_error')}</p>
          <h1 className="theme-heading text-3xl md:text-5xl mb-6">{siteText('pages/CourseDetail', 'course_not_found')}</h1>
          {coursesError && <p className="mb-8 text-[var(--theme-brown-soft)] text-lg">{coursesError}</p>}
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--theme-primary)] px-10 py-5 text-sm font-black uppercase tracking-[0.25em] text-white hover:bg-[var(--theme-primary-dark)] transition shadow-xl"
          >{siteText('pages/CourseDetail', 'return_to_courses')}</button>
        </div>
      </main>
    );
  const d = useMemo(
    () =>
      Array.isArray(c?.subCourses) && c.subCourses.length > 0
        ? c.subCourses
        : c?.isParentCourse || c?.slug === 'mfa-course'
          ? coursesData
              .filter(
                (item) => item.parentCourse === 'MFA Course' && !item.isParentCourse && item.slug !== 'mfa-course',
              )
              .map((item) => ({
                name: item.course_name,
                slug: item.slug,
                dates: item.dates,
                duration: item.duration,
                location: item.location,
                badge: item.badge || item.certificateBadge,
                subtitle: item.subTitle,
                image: item.coverImage,
              }))
          : [],
    [c, coursesData],
  );
  const u = c.coverImage || c.curriculum?.[0]?.image || '/uploads/home1/logo.webp';
  const p = c.curriculum ?? [];
  const h = c.eligible ?? [];
  return (
    <div className="bg-[var(--theme-bg)] text-[var(--theme-text)] w-full overflow-x-hidden">
      <main className="w-full">
        <CourseHero course={c} coverImage={u} eligible={h} />
        <div className="relative overflow-hidden bg-linear-to-b from-[var(--theme-surface-soft)] via-[#fffcfd] to-[var(--theme-surface)]">
          <style>{`
             @keyframes globalFloat1 {
               0%, 100% { transform: translate3d(0, 0, 0); }
               50% { transform: translate3d(25px, -15px, 0); }
             }
             .global-float-1 { animation: globalFloat1 16s ease-in-out infinite; }
          `}</style>
          <div className="global-float-1 pointer-events-none absolute top-1/4 right-0 h-[45rem] w-[45rem] rounded-full bg-[var(--theme-primary)]/5 blur-[120px]" />
          {c.parentCourse && !c.isParentCourse && (
            <div className="relative z-10 px-6 pt-10 md:px-16 mx-auto max-w-8xl">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-[24px] border border-[var(--theme-primary)]/20 bg-linear-to-r from-white via-[var(--theme-surface-soft)] to-white shadow-sm">
                <div className="flex items-center gap-3 text-center sm:text-left">
                  <div className="h-10 w-10 rounded-xl bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] flex items-center justify-center shrink-0">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-[var(--theme-primary)]">{siteText('pages/CourseDetail', 'specialized_fellowship_track')}</p>
                    <p className="text-sm font-bold text-[var(--theme-text)]">
                      {siteText('pages/CourseDetail', 'this_course_is_part_of')}{' '}
                      <span className="text-[var(--theme-primary)] font-black">{siteText('pages/CourseDetail', 'mfa_course_master_fellowship_in')}</span>
                    </p>
                  </div>
                </div>
                <Link
                  to="/courses/mfa-course"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--theme-primary)] text-white text-xs font-black uppercase tracking-wider hover:bg-[var(--theme-primary-dark)] transition shadow-sm whitespace-nowrap"
                >
                  <span>{siteText('pages/CourseDetail', 'view_full_mfa_program')}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}
          {d.length > 0 && (
            <section className="relative z-10 px-6 pt-16 md:px-16 mx-auto max-w-8xl">
              <div className="mb-10 text-center md:text-left">
                <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white px-5 py-2 shadow-sm">
                  <Sparkles className="h-4 w-4 text-[var(--theme-primary)]" />
                  <span className="theme-section-note text-[11px] font-black uppercase text-[var(--theme-primary)] tracking-widest">{siteText('pages/CourseDetail', 'modular_specialization_tracks')}</span>
                </div>
                <h2 className="theme-heading text-3xl md:text-5xl font-bold">
                  {siteText('pages/CourseDetail', 'courses_included_under')}{' '}
                  <span className="theme-heading-accent">{c.course_name}</span>
                </h2>
                <p className="mt-3 text-[var(--theme-brown-soft)] max-w-3xl text-base md:text-lg">{siteText('pages/CourseDetail', 'participants_can_enroll_in_the')}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {d.map((item, index) => (
                  <CourseCard
                    key={item.slug || index}
                    index={index}
                    course={{
                      title: item.name,
                      image: item.image,
                      slug: item.slug,
                      badge: `Module ${index + 1}`,
                    }}
                  />
                ))}
              </div>
            </section>
          )}
          <Eligibility eligible={h} />
          {p.length > 0 && <CourseSyllabus curriculum={p} />}
          <div className="relative z-10 pb-16">
            <CurriculumHighlights />
          </div>
          <RelatedCourses currentCourseSlug={courseSlug} coursesData={coursesData} />
          <QuickEnquiry courseName={c.course_name} />
        </div>
      </main>
    </div>
  );
};
