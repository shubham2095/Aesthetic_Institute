import { ArrowDown, Award } from 'lucide-react';
import { CourseCard } from '@/components/public/CourseCard.jsx';
import { COURSES } from '@/utils/courses.js';
import { siteText } from '@/context/content.js';
export const CoursesHero = () => {
  const e = {
    badge: siteText('pages/Courses', 'your_path_to_professional_brilliance'),
    description:
      siteText('pages/Courses', 'browse_our_curated_selection_of'),
    image: '/uploads/stock/photo-1606811841689-23dfddce3e95-1200.jpg',
    primaryButton: siteText('pages/Courses', 'explore_programs'),
    secondaryButton: 'Brochure',
  };
  return (
    <section className="relative overflow-hidden w-full h-auto lg:h-[88vh]">
      <div className="flex flex-col lg:block w-full h-full bg-white lg:bg-transparent">
        <div
          className="relative w-full h-[45vh] sm:h-[50vh] lg:h-full lg:absolute lg:inset-0 bg-cover bg-center shrink-0"
          style={{
            backgroundImage: `url(${e.image})`,
          }}
        >
          <div className="absolute inset-0 bg-black/10 lg:bg-black/50" />
          <div className="absolute inset-0 hidden lg:block bg-linear-to-t md:bg-linear-to-r from-[#111111]/82 via-[#111111]/16 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white to-transparent lg:hidden" />
          <div className="absolute bottom-10 right-10 hidden lg:block animate-spin-slow">
            <div className="w-40 h-40 border border-white/20 rounded-full flex items-center justify-center backdrop-blur-sm relative bg-white/5">
              <div className="absolute inset-2 border border-[var(--theme-primary)]/30 rounded-full" />
              <div className="text-center px-2">
                <span className="text-[var(--theme-primary)] font-black text-2xl block">{siteText('pages/Courses', '5000')}</span>
                <span className="text-white/60 text-[9px] font-bold uppercase tracking-widest leading-tight">{siteText('pages/Courses', 'successful_graduates')}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-10 flex h-full flex-1 flex-col justify-center px-5 py-10 sm:px-12 lg:px-20 max-w-8xl mx-auto bg-white lg:bg-transparent -mt-10 lg:mt-0 w-full">
          <div className="relative z-10 max-w-4xl space-y-6 md:space-y-8 animate-fade-in-up w-full">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[var(--theme-primary)]/10 lg:bg-white/10 backdrop-blur-md rounded-2xl border border-[var(--theme-primary)]/20 lg:border-white/20 hidden md:block">
                <Award className="w-8 h-8 text-[var(--theme-primary)] lg:text-white" />
              </div>
              <div className="space-y-1">
                <span className="inline-block px-3 py-1 rounded-sm bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] border border-[var(--theme-primary)]/20 lg:border-transparent lg:bg-[var(--theme-primary)]/90 lg:text-white font-black text-[10px] tracking-widest uppercase">
                  {e.badge}
                </span>
                <h1 className="text-3xl md:text-7xl font-black text-gray-900 lg:text-white leading-tight uppercase tracking-tighter">
                  {siteText('pages/Courses', 'discover')}{' '}
                  <br />
                  {siteText('pages/Courses', 'learn')}{' '}
                  <br />{siteText('pages/Courses', 'flourish')}</h1>
              </div>
            </div>
            <p className="text-gray-700 lg:text-white/80 text-md md:text-2xl leading-relaxed max-w-2xl font-medium border-l-4 border-[var(--theme-primary)] pl-6">
              {e.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => {
                  document.getElementById('academic-excellence')?.scrollIntoView({
                    behavior: 'smooth',
                  });
                }}
                className="bg-[var(--theme-primary)] text-white px-10 py-4.5 rounded-full font-black text-xs md:text-sm tracking-[0.2em] transition-all hover:bg-[var(--theme-primary-dark)] active:scale-95 shadow-2xl flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto"
              >
                {e.primaryButton}
                <ArrowDown className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-[var(--theme-primary)] text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white lg:border-[var(--theme-primary-soft)] lg:bg-[var(--theme-primary)]/85 lg:backdrop-blur-md lg:text-white px-10 py-4.5 rounded-full font-black text-xs md:text-sm tracking-[0.2em] transition-all lg:hover:bg-[var(--theme-primary-dark)] lg:hover:border-[var(--theme-primary-dark)] flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto">
                {e.secondaryButton}
                <span className="text-xl">⤓</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }
        .animate-spin-slow {
          animation: spinSlow 20s linear infinite;
        }
      `,
        }}
      />
    </section>
  );
};
export const SignatureCourses = ({ coursesData = COURSES }) => {
  const r = coursesData.map((item) => ({
    title: item.course_name,
    image: item.coverImage,
    slug: item.slug,
    badge: item.badge,
    dates: item.dates,
    parentCourse: item.parentCourse,
  }));
  return (
    <section id="academic-excellence" className="py-12 bg-[var(--theme-surface)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-125 h-125 bg-[var(--theme-primary)]/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-100 h-100 bg-[var(--theme-primary-soft)]/10 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3" />
      <div className="max-w-8xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-16 mb-16 md:mb-20">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0 w-full md:w-auto">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <span className="w-12 h-px bg-[var(--theme-primary)]" />
              <span className="theme-section-note">{siteText('pages/Courses', 'academic_excellence')}</span>
            </div>
            <h2 className="theme-heading text-3xl md:text-5xl">
              {siteText('pages/Courses', 'our')}{' '}
              <span className="theme-heading-accent">{siteText('pages/Courses', 'signature')}</span> <br />{siteText('pages/Courses', 'educational_programs')}</h2>
          </div>
          <div className="w-full md:w-auto md:max-w-lg mt-6 md:mt-0 relative">
            <div className="absolute -top-8 -left-2 md:-top-16 md:-left-8 text-[var(--theme-primary)] opacity-[0.06] pointer-events-none select-none z-0">
              <svg className="w-28 h-28 md:w-40 md:h-40" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="pl-6 border-l-[3px] border-[var(--theme-primary)] text-lg md:text-xl text-[var(--theme-text)] italic font-light leading-relaxed relative z-10">
              {siteText('pages/Courses', 'transforming_practitioners_into')}{' '}
              <strong className="font-semibold text-[var(--theme-primary)]">{siteText('pages/Courses', 'masters')}</strong>
              {' '}{siteText('pages/Courses', 'of_aesthetic_science_through_rigorous')}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {r.map((item, index) => (
            <CourseCard key={item.slug || index} course={item} index={index} />
          ))}
        </div>
        <div className="mt-20 text-center">
          <p className="text-[var(--theme-brown-soft)] text-lg mb-6 tracking-widest">{siteText('pages/Courses', 'can_t_find_what_you')}</p>
          <button className="border-b border-[var(--theme-primary)] text-[var(--theme-primary)] font-bold text-base tracking-[0.2em] uppercase pb-2 hover:text-[var(--theme-primary-dark)] hover:border-[var(--theme-primary-dark)] transition-all">{siteText('pages/Courses', 'download_full_prospectus')}</button>
        </div>
      </div>
    </section>
  );
};
export const CoursesPage = ({ coursesData }) => (
  <div>
    <CoursesHero />
    <SignatureCourses coursesData={coursesData} />
  </div>
);
