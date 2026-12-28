import { ArrowLeft, ArrowRight, Clock, GraduationCap, IndianRupee, Sparkles, Wifi } from 'lucide-react';
import { Link } from 'react-router';
import { heroFade } from '@/components/public/course/motion.js';
import { motion } from 'motion/react';
import { siteText } from '@/context/content.js';
export const CourseHero = ({ course, coverImage, eligible }) => (
  <section className="relative overflow-hidden w-full h-auto lg:h-[90vh]">
    <style>{`
        @keyframes cdHeroGlowOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(20px, -25px, 0) scale(1.1); }
        }
        @keyframes cdHeroGlowTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-25px, 20px, 0) scale(1.08); }
        }
        @keyframes cdFlowerFloat1 {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
          50% { transform: translate3d(12px, -15px, 0) rotate(8deg) scale(1.05); }
        }
        @keyframes cdFlowerFloat2 {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
          50% { transform: translate3d(-12px, 15px, 0) rotate(-8deg) scale(1.05); }
        }
        .cd-hero-glow-1 { animation: cdHeroGlowOne 12s ease-in-out infinite; }
        .cd-hero-glow-2 { animation: cdHeroGlowTwo 14s ease-in-out infinite; }
        .cd-flower-1 { animation: cdFlowerFloat1 13s ease-in-out infinite; }
        .cd-flower-2 { animation: cdFlowerFloat2 15s ease-in-out infinite; }
      `}</style>
    <div className="flex flex-col lg:block w-full h-full bg-white lg:bg-transparent">
      <div
        className="relative w-full h-[45vh] sm:h-[50vh] lg:h-full lg:absolute lg:inset-0 bg-cover bg-center shrink-0"
        style={{
          backgroundImage: `url(${coverImage})`,
        }}
        aria-hidden
      >
        <div className="absolute inset-0 bg-black/10 lg:bg-black/25" aria-hidden />
        <div
          className="absolute inset-0 hidden lg:block bg-linear-to-r from-[#111111]/85 via-[#111111]/35 to-transparent"
          aria-hidden
        />
        <div
          className="absolute inset-0 hidden lg:block bg-linear-to-t from-black/50 via-transparent to-black/10"
          aria-hidden
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white to-transparent lg:hidden" />
        <div className="cd-hero-glow-1 absolute -left-24 top-12 h-72 w-72 rounded-full bg-white/10 blur-3xl pointer-events-none hidden lg:block" />
        <div className="cd-hero-glow-2 absolute bottom-12 right-12 h-80 w-80 rounded-full bg-[var(--theme-primary-soft)]/15 blur-3xl pointer-events-none hidden lg:block" />
        <div className="absolute left-8 top-24 z-10 cd-flower-1 opacity-25 pointer-events-none hidden lg:block">
          <svg viewBox="0 0 120 120" className="h-32 w-32">
            <path
              d="M60 18c8 16-2 23-10 29 18 0 26 12 26 22 0 13-12 22-26 22 8-6 18-13 10-29-8 16-18 23-26 29 14 0 26-9 26-22 0-10 8-22 26-22-8-6-18-13-10-29Z"
              fill="var(--theme-primary)"
            />
          </svg>
        </div>
        <div className="absolute right-12 top-36 z-10 cd-flower-2 opacity-20 pointer-events-none hidden lg:block">
          <svg viewBox="0 0 120 120" className="h-36 w-36">
            <path
              d="M60 22c10 15 4 24-6 32 19 4 26 16 22 28-4 12-20 17-32 9 9-5 17-14 9-30-8 16-18 23-32 17 14-2 25-14 20-24-4-9 2-20 19-32-7-1-16-8-11-19Z"
              fill="var(--theme-primary-soft)"
            />
          </svg>
        </div>
      </div>
      <div className="relative z-20 flex h-full flex-1 flex-col justify-center px-5 py-10 sm:px-12 lg:px-16 w-full mx-auto max-w-8xl bg-white lg:bg-transparent -mt-10 lg:mt-0">
        <motion.div variants={heroFade} initial="hidden" animate="show" className="max-w-5xl">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-primary)]/20 lg:border-white/25 bg-[var(--theme-primary)]/10 lg:bg-white/10 px-5 py-2.5 text-[11px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)] lg:text-white/90 backdrop-blur-xl shadow-none lg:shadow-2xl">
              <Sparkles className="h-4 w-4 text-[var(--theme-primary)] lg:text-[var(--theme-primary-soft)]" />
              {course.parentCourse && !course.isParentCourse ? `${course.parentCourse} Track` : siteText('course/CourseHero', 'course_program')}
            </span>
            {course.certificateBadge && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 lg:bg-amber-400/20 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-amber-800 lg:text-amber-200 backdrop-blur-xl">
                {'🎖️ '}
                {course.certificateBadge}
              </span>
            )}
          </div>
          <h1 className="mt-7 max-w-4xl text-3xl md:text-5xl lg:text-7xl font-bold leading-[0.95] tracking-tight text-gray-900 lg:text-white uppercase drop-shadow-none lg:drop-shadow-2xl">
            {course.course_name}
          </h1>
          {course.subTitle && (
            <p className="mt-4 text-base md:text-lg font-semibold tracking-wide text-[var(--theme-primary)] lg:text-white/90">
              {course.subTitle}
            </p>
          )}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 rounded-[32px] border border-black/10 lg:border-white/20 bg-black/5 lg:bg-white/20 p-5 backdrop-blur-2xl shadow-none lg:shadow-[0_32px_80px_rgba(0,0,0,0.35)]">
            <div className="rounded-[24px] border border-transparent lg:border-white/10 bg-white lg:bg-black/20 px-5 py-4 transition lg:hover:bg-black/30">
              <div className="flex items-center gap-2.5 text-gray-400 lg:text-white/50">
                <Clock className="h-4 w-4" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">{siteText('course/CourseHero', 'duration')}</span>
              </div>
              <p className="mt-2.5 text-base font-bold text-gray-900 lg:text-white">{course.duration}</p>
            </div>
            <div className="rounded-[24px] border border-transparent lg:border-white/10 bg-white lg:bg-black/20 px-5 py-4 transition lg:hover:bg-black/30">
              <div className="flex items-center gap-2.5 text-gray-400 lg:text-white/50">
                <Wifi className="h-4 w-4" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">{siteText('course/CourseHero', 'mode')}</span>
              </div>
              <p className="mt-2.5 text-base font-bold text-gray-900 lg:text-white">{course.mode}</p>
            </div>
            <div className="rounded-[24px] border border-transparent lg:border-white/10 bg-white lg:bg-black/20 px-5 py-4 transition lg:hover:bg-black/30">
              <div className="flex items-center gap-2.5 text-gray-400 lg:text-white/50">
                <IndianRupee className="h-4 w-4" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">{siteText('course/CourseHero', 'fee')}</span>
              </div>
              <p className="mt-2.5 text-base font-bold text-gray-900 lg:text-white">{course.fee}</p>
            </div>
            {course.dates && (
              <div className="rounded-[24px] border border-transparent lg:border-white/10 bg-white lg:bg-black/20 px-5 py-4 transition lg:hover:bg-black/30">
                <div className="flex items-center gap-2.5 text-gray-400 lg:text-white/50">
                  <span className="text-xs">📅</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">{siteText('course/CourseHero', 'dates')}</span>
                </div>
                <p className="mt-2.5 text-sm md:text-base font-bold text-gray-900 lg:text-white">{course.dates}</p>
              </div>
            )}
            {course.location && (
              <div className="rounded-[24px] border border-transparent lg:border-white/10 bg-white lg:bg-black/20 px-5 py-4 transition lg:hover:bg-black/30">
                <div className="flex items-center gap-2.5 text-gray-400 lg:text-white/50">
                  <span className="text-xs">📍</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.3em]">{siteText('course/CourseHero', 'location')}</span>
                </div>
                <p className="mt-2.5 text-base font-bold text-gray-900 lg:text-white">{course.location}</p>
              </div>
            )}
            <div className="rounded-[24px] border border-transparent lg:border-white/10 bg-white lg:bg-black/20 px-5 py-4 transition lg:hover:bg-black/30">
              <div className="flex items-center gap-2.5 text-gray-400 lg:text-white/50">
                <GraduationCap className="h-4 w-4" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">{siteText('course/CourseHero', 'eligible')}</span>
              </div>
              <p className="mt-2.5 text-sm font-bold text-gray-900 lg:text-white leading-snug">
                {eligible.length ? eligible.join(', ') : '—'}
              </p>
            </div>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row items-center gap-4">
            <a
              href={siteText('course/CourseHero', 'href_919625243100')}
              className="bg-[var(--theme-primary)] text-white px-10 md:px-12 py-4.5 rounded-full font-black text-xs md:text-sm tracking-[0.25em] transition-all hover:bg-[var(--theme-primary-dark)] hover:-translate-y-1 active:scale-95 shadow-2xl lg:shadow-[0_20px_48px_rgba(90,16,35,0.4)] flex items-center justify-center gap-3 group w-full sm:w-auto"
            >{siteText('course/CourseHero', 'enquire_now')}<ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </a>
            <Link
              to="/courses"
              className="border border-gray-200 lg:border-white/30 bg-black/5 lg:bg-white/10 backdrop-blur-xl text-gray-600 lg:text-white px-10 md:px-12 py-4.5 rounded-full font-black text-xs md:text-sm tracking-[0.25em] transition-all hover:bg-black/10 lg:hover:bg-white lg:hover:text-[var(--theme-primary)] flex items-center justify-center gap-3 shadow-none lg:shadow-lg w-full sm:w-auto"
            >
              <ArrowLeft className="w-5 h-5" />{siteText('course/CourseHero', 'back')}</Link>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
