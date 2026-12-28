import { ChevronRight, Mail, Menu, Phone, X } from 'lucide-react';
import { FALLBACK_COURSES } from '@/data/courses.js';
import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import { useEnrollModal } from '@/context/EnrollModal.jsx';
export const NAV_LINKS = [
  {
    label: 'HOME',
    path: '/',
  },
  {
    label: 'ABOUT',
    path: '/about',
  },
  {
    label: 'COURSES',
    path: '/courses',
  },
  {
    label: 'TESTIMONIALS',
    path: '/testimonials',
  },
  {
    label: 'ALUMNI',
    path: '/alumni',
  },
  {
    label: 'BLOGS',
    path: '/blogs',
  },
  {
    label: 'TEAM',
    path: '/team',
  },
  {
    label: 'CONTACT',
    path: '/contact',
  },
  {
    label: 'CAREERS',
    path: '/careers',
  },
];
export const Header = ({ dynamicCourses = FALLBACK_COURSES }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isMobileCoursesOpen, setIsMobileCoursesOpen] = useState(false);
  const location = useLocation();
  const h = (T) => location.pathname === T;
  const { openEnrollModal } = useEnrollModal();
  const g =
    location.pathname === '/courses' ||
    location.pathname === '/courses-details' ||
    location.pathname.startsWith('/courses/');
  useEffect(() => {
    setIsMenuOpen(false);
    setIsMobileCoursesOpen(false);
    setIsCoursesOpen(true);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }, [location.pathname]);
  const [isMfaOpen, setIsMfaOpen] = useState(true);
  const w = dynamicCourses.find((item) => item.slug === 'mfa-course') || {
    course_name: 'MFA Course',
    slug: 'mfa-course',
  };
  const j = dynamicCourses.filter(
    (item) => item.parentCourse === 'MFA Course' && !item.isParentCourse && item.slug !== 'mfa-course',
  );
  const C = dynamicCourses.filter((item) => item.parentCourse !== 'MFA Course' && item.slug !== 'mfa-course');
  return (
    <header className="w-full sticky top-0 z-50 backdrop-blur-md">
      <div className="bg-[var(--theme-surface-soft)]/95 text-[var(--theme-brown)] border-b border-[var(--theme-border)]">
        <div className="max-w-400 mx-auto px-4 lg:px-6 py-2 flex flex-col md:flex-row flex-nowrap md:justify-between items-center gap-3 md:gap-4 overflow-x-auto no-scrollbar">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold tracking-wide min-w-0 w-full md:w-auto">
            <span className="flex items-center gap-1 truncate">
              <Mail size={13} className="shrink-0 text-[var(--theme-primary)]" />
              <span className="hidden lg:inline">aestheticinstituteindia@gmail.com</span>
              <span className="lg:hidden hidden md:inline">aestheticinstituteindia...</span>
              <span className="md:hidden">aestheticinstituteindia</span>
            </span>
            <span className="text-[var(--theme-primary-soft)] hidden md:inline">|</span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Phone size={13} className="shrink-0 text-[var(--theme-primary)]" />
              <span className="md:text-xs lg:text-sm">+91-9953-931-000</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 shrink-0">
            <Link
              to="/faccon27"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-[100px] md:min-w-[120px] xl:min-w-[150px] h-8 md:h-9 lg:h-12 items-center justify-center rounded-md border border-[#d7a6b5] bg-linear-to-b from-white to-[#fff5f8] px-3 md:px-4 lg:px-6 text-[10px] md:text-[13px] xl:text-base font-black tracking-wider lg:tracking-[0.15em] text-[var(--theme-primary)] transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_8px_16px_rgba(90,16,35,0.08),0_15px_30px_rgba(90,16,35,0.12)] hover:-translate-y-1 hover:border-[#c9879b] hover:from-[#fffafd] hover:to-[#fdebf1] hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_12px_24px_rgba(90,16,35,0.12),0_20px_40px_rgba(90,16,35,0.18)]"
            >
              FACCON 2027
            </Link>
            <Link
              to="https://smilingfaces.org.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-[100px] md:min-w-[120px] xl:min-w-[150px] h-8 md:h-9 lg:h-12 items-center justify-center rounded-md border border-[#d7a6b5] bg-linear-to-r from-[#fff8fa] via-[#f8e7ec] to-[#efd5dd] px-3 md:px-4 lg:px-6 text-[10px] md:text-[13px] xl:text-base font-black tracking-wider lg:tracking-[0.15em] text-[var(--theme-primary)] transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_8px_18px_rgba(90,16,35,0.10),0_15px_30px_rgba(90,16,35,0.14)] hover:-translate-y-1 hover:border-[#c9879b] hover:from-[#fffafd] hover:via-[#fbeef2] hover:to-[#f3dde4] hover:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_12px_26px_rgba(90,16,35,0.14),0_20px_40px_rgba(90,16,35,0.20)]"
            >
              Smiling Faces
            </Link>
          </div>
        </div>
      </div>
      <nav className="bg-[var(--theme-surface-soft)]/95 border-b border-[var(--theme-border)] shadow-sm">
        <div className="max-w-400 mx-auto px-4 lg:px-6 py-3 md:py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center shrink-0 max-w-[60%] sm:max-w-none">
            <img
              src="/home1/logo.webp"
              width={150}
              height={150}
              alt="Aesthetic Institute of India Logo"
              className="h-8 md:h-10 w-auto object-contain"
            />
          </Link>
          <div className="hidden xl:flex flex-1 justify-center items-center">
            <div className="flex gap-6 2xl:gap-8 text-[var(--theme-brown)] text-sm tracking-widest font-bold items-center">
              {NAV_LINKS.map(({ label, path }) =>
                label === 'COURSES' ? (
                  <div
                    key={path}
                    className="relative group focus-within:z-[55]"
                    onMouseEnter={() => setIsCoursesOpen(false)}
                    onFocus={() => setIsCoursesOpen(false)}
                  >
                    <Link
                      to={path}
                      className={`pb-1 hover:text-[var(--theme-primary)] transition uppercase whitespace-nowrap inline-flex items-center gap-1 ${g ? 'border-b-2 border-[var(--theme-primary-soft)] text-[var(--theme-primary)] drop-shadow-[0_0_12px_rgba(90,16,35,0.35)]' : 'text-[var(--theme-brown)]'}`}
                    >
                      {label}
                      <span className="text-[10px] opacity-70 font-black translate-y-px" aria-hidden>
                        ▾
                      </span>
                    </Link>
                    <div
                      className={`absolute left-1/2 top-full z-[60] w-[min(100vw-2rem,32rem)] max-w-[32rem] -translate-x-1/2 pt-3 opacity-0 invisible pointer-events-none transition-[opacity,visibility,transform] duration-300 ease-out translate-y-1 ${isCoursesOpen ? '' : 'group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:visible group-focus-within:pointer-events-auto group-focus-within:translate-y-0'}`}
                      role="menu"
                      aria-label="Course programs"
                    >
                      <div className="overflow-hidden rounded-xl border border-[var(--theme-border)] bg-white shadow-[0_22px_48px_rgba(90,16,35,0.14)] max-h-[82vh] overflow-y-auto no-scrollbar">
                        <div className="py-2">
                          <div className="bg-[var(--theme-surface-soft)]/60 border-b border-[var(--theme-border)]/70 pb-2 mb-1">
                            <Link
                              to={`/courses/${w.slug}`}
                              role="menuitem"
                              className="group/item relative flex items-center justify-between gap-3 px-5 py-3 text-left transition-all duration-300 hover:bg-white"
                            >
                              <span className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-[var(--theme-primary)] opacity-100" />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-black tracking-widest text-white bg-[var(--theme-primary)] px-2 py-0.5 rounded-full uppercase">
                                    Master Program
                                  </span>
                                </div>
                                <span className="block mt-1 text-sm font-black leading-snug tracking-wide text-[var(--theme-primary)]">
                                  {w.course_name}
                                </span>
                              </div>
                              <ChevronRight
                                className="h-5 w-5 shrink-0 text-[var(--theme-primary)] transition-transform duration-300 group-hover/item:translate-x-1"
                                strokeWidth={2.5}
                              />
                            </Link>
                            <div className="pl-6 pr-3 py-1 space-y-1">
                              {j.map((item) => (
                                <Link
                                  key={item.slug}
                                  to={`/courses/${item.slug}`}
                                  role="menuitem"
                                  className="group/sub relative flex items-center gap-3 rounded-lg px-4 py-2 text-left transition-all duration-200 hover:bg-white border-l-2 border-[var(--theme-primary)]/20 hover:border-[var(--theme-primary)]"
                                >
                                  <div className="min-w-0 flex-1">
                                    <span className="text-xs font-bold leading-snug tracking-wide text-[var(--theme-brown)] transition-colors group-hover/sub:text-[var(--theme-primary)] flex items-center gap-2">
                                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-primary)] shrink-0" />
                                      <span className="truncate">{item.course_name}</span>
                                    </span>
                                  </div>
                                  <ChevronRight
                                    className="h-3.5 w-3.5 shrink-0 text-[var(--theme-primary)] opacity-0 group-hover/sub:opacity-100 transition-opacity"
                                    strokeWidth={2.5}
                                  />
                                </Link>
                              ))}
                            </div>
                          </div>
                          <div className="px-5 pt-2 pb-1 text-[10px] font-black uppercase tracking-[0.25em] text-[var(--theme-brown-soft)]/70">
                            Signature Academic Programs
                          </div>
                          {C.map((item) => (
                            <Link
                              key={item.course_name}
                              to={`/courses/${item.slug}`}
                              role="menuitem"
                              className="group/item relative flex items-center gap-3 px-5 py-3 text-left transition-all duration-300 hover:bg-[var(--theme-surface-soft)]"
                            >
                              <span className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-[var(--theme-primary)] opacity-0 transition-opacity duration-300 group-hover/item:opacity-100" />
                              <span className="min-w-0 flex-1 text-sm font-bold leading-snug tracking-wide text-[var(--theme-brown)] transition-colors duration-300 group-hover/item:text-[var(--theme-primary)]">
                                {item.course_name}
                              </span>
                              <ChevronRight
                                className="h-5 w-5 shrink-0 text-[var(--theme-primary)] opacity-0 transition-all duration-300 group-hover/item:translate-x-1 group-hover/item:opacity-100"
                                strokeWidth={2.5}
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={path}
                    to={path}
                    className={`pb-1 hover:text-[var(--theme-primary)] transition uppercase whitespace-nowrap ${h(path) ? 'border-b-2 border-[var(--theme-primary-soft)] text-[var(--theme-primary)] drop-shadow-[0_0_12px_rgba(90,16,35,0.35)]' : 'text-[var(--theme-brown)]'}`}
                  >
                    {label}
                  </Link>
                ),
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-px bg-[var(--theme-border)] hidden xl:block" />
            <button
              onClick={openEnrollModal}
              className="hidden sm:inline-flex min-w-39 h-12 items-center justify-center rounded-md bg-[var(--theme-primary)] px-6 xl:px-8 text-[11px] xl:text-xs font-black tracking-[0.28em] text-white transition-all duration-300 whitespace-nowrap shadow-[0_14px_30px_rgba(90,16,35,0.28)] hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(90,16,35,0.34)] hover:bg-[var(--theme-primary-dark)]"
            >
              ENROLL ME
            </button>
            <button
              className="xl:hidden inline-flex h-12 w-12 items-center justify-center rounded-md border border-[var(--theme-border)] bg-white text-[var(--theme-brown)] shadow-[0_10px_24px_rgba(90,16,35,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--theme-surface)] hover:shadow-[0_14px_30px_rgba(90,16,35,0.18)]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
      <div
        className={`xl:hidden bg-[var(--theme-surface-soft)] border-b border-[var(--theme-border)] shadow-md overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-5 py-3 flex flex-col overflow-y-auto max-h-[85vh]">
          {NAV_LINKS.map(({ label, path }) =>
            label === 'COURSES' ? (
              <div key={label} className="border-b border-[var(--theme-border)]">
                <button
                  type="button"
                  onClick={() => setIsMobileCoursesOpen((A) => !A)}
                  className={`w-full font-bold text-xs tracking-widest py-3.5 flex items-center justify-between gap-2 hover:text-[var(--theme-primary)] transition uppercase ${g ? 'text-[var(--theme-primary)]' : 'text-[var(--theme-brown)]'}`}
                >
                  {label}
                  <ChevronRight
                    className={`h-4 w-4 opacity-50 transition-transform duration-300 ${isMobileCoursesOpen ? 'rotate-90' : ''}`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isMobileCoursesOpen ? 'max-h-[70vh] opacity-100 pb-3' : 'max-h-0 opacity-0'}`}
                >
                  <div className="overflow-hidden rounded-xl border border-[var(--theme-border)] bg-white shadow-[0_14px_32px_rgba(90,16,35,0.08)]">
                    <div className="py-2">
                      <div className="bg-[var(--theme-surface-soft)]/70 border-b border-[var(--theme-border)]/70 pb-2 mb-1">
                        <Link
                          to={`/courses/${w.slug}`}
                          onClick={() => setIsMenuOpen(false)}
                          className="flex items-center justify-between px-4 py-3"
                        >
                          <div>
                            <span className="text-[9px] font-black tracking-widest text-white bg-[var(--theme-primary)] px-2 py-0.5 rounded-full uppercase">
                              Master Program
                            </span>
                            <span className="block mt-1 text-sm font-black text-[var(--theme-primary)]">
                              {w.course_name}
                            </span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-[var(--theme-primary)]" />
                        </Link>
                        <div className="pl-5 pr-3 space-y-1 pt-1">
                          {j.map((item) => (
                            <Link
                              key={item.slug}
                              to={`/courses/${item.slug}`}
                              onClick={() => setIsMenuOpen(false)}
                              className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-[var(--theme-brown)] hover:text-[var(--theme-primary)] hover:bg-white"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[var(--theme-primary)] shrink-0" />
                              <span className="truncate">{item.course_name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div className="px-4 pt-2 pb-1 text-[9px] font-black uppercase tracking-[0.2em] text-[var(--theme-brown-soft)]/70">
                        Signature Programs
                      </div>
                      <ul className="py-1">
                        {C.map((item) => (
                          <li key={item.course_name}>
                            <Link
                              to={`/courses/${item.slug}`}
                              onClick={() => setIsMenuOpen(false)}
                              className="group/m relative flex items-center gap-3 px-4 py-3 transition-colors duration-300 hover:bg-[var(--theme-surface-soft)]"
                            >
                              <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-[var(--theme-primary)] opacity-0 transition-opacity duration-300 group-hover/m:opacity-100" />
                              <span className="min-w-0 flex-1 text-left text-sm font-bold leading-snug tracking-wide text-[var(--theme-brown)] transition-colors duration-300 group-hover/m:text-[var(--theme-primary)]">
                                {item.course_name}
                              </span>
                              <ChevronRight
                                className="h-4 w-4 shrink-0 text-[var(--theme-primary)] opacity-40 transition-all duration-300 group-hover/m:translate-x-0.5 group-hover/m:opacity-100"
                                strokeWidth={2.5}
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={label}
                to={path}
                onClick={() => setIsMenuOpen(false)}
                className={`font-bold text-xs tracking-widest py-3.5 border-b border-[var(--theme-border)] hover:text-[var(--theme-primary)] transition uppercase ${h(path) ? 'text-[var(--theme-primary)] border-b-2 border-[var(--theme-primary-soft)]' : 'text-[var(--theme-brown)]'}`}
              >
                {label}
              </Link>
            ),
          )}
          <button
            onClick={() => {
              setIsMenuOpen(false);
              openEnrollModal();
            }}
            className="mt-4 mb-2 inline-flex h-12 w-full items-center justify-center rounded-md bg-[var(--theme-primary)] px-6 text-[11px] font-black tracking-[0.28em] text-white transition-all duration-300 text-center shadow-[0_14px_30px_rgba(90,16,35,0.28)] hover:bg-[var(--theme-primary-dark)]"
          >
            ENROLL ME
          </button>
        </div>
      </div>
    </header>
  );
};
