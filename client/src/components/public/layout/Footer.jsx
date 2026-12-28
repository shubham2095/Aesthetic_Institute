import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { COURSES } from '@/utils/courses.js';
import { Facebook, Instagram, Youtube } from '@/components/public/icons/brand';
import { Link } from 'react-router';
import { useEnrollModal } from '@/context/EnrollModal.jsx';
import { siteText, withExtras } from '@/context/content.js';
export const Footer = () => {
  const { openEnrollModal } = useEnrollModal();
  const r = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };
  const listed = COURSES.filter((item) => item.slug === 'mfa-course' || !item.parentCourse || item.isParentCourse);
  const links = siteText('layout/Footer', 'courseLinks') || [];
  const i = [
    ...links.flatMap((link) => listed.filter((course) => course.slug === link.slug).map((course) => ({ ...course, course_name: link.label }))),
    ...listed.filter((course) => !links.some((link) => link.slug === course.slug)),
  ];
  return (
    <footer className="relative overflow-hidden bg-linear-to-b from-[#fdfbf9] via-[#f7f1ed] to-[#ede4df] text-[var(--theme-text)] pt-16 md:pt-24 pb-12 px-4 md:px-6 border-t-4 border-[var(--theme-primary)]">
      <style>{`
        @keyframes drift {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(15px, -15px); }
        }
        .animate-drift { animation: drift 10s ease-in-out infinite; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      <div className="pointer-events-none absolute -left-20 top-20 select-none opacity-[0.03] animate-drift">
        <h2 className="text-[280px] font-black leading-none tracking-tighter text-[var(--theme-primary)]">{siteText('layout/Footer', 'aii')}</h2>
      </div>
      <div className="relative z-10 max-w-8xl mx-auto">
        <div className="rounded-3xl md:rounded-5xl border border-[var(--theme-border)]/60 bg-white/60 backdrop-blur-2xl px-5 pt-5 pb-4 md:px-14 md:pt-14 md:pb-5 shadow-2xl overflow-hidden relative">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--theme-primary)]/5 blur-3xl" />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-16 xl:gap-12">
            <div className="xl:col-span-4 flex flex-col justify-between items-center xl:items-start text-center xl:text-left">
              <div>
                <div className="mb-10 inline-flex items-center gap-4 rounded-full border border-[var(--theme-border)] bg-white/80 px-5 py-2.5 shadow-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-[var(--theme-primary)] animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-primary)]/80">{siteText('layout/Footer', 'clinical_est_2010')}</span>
                </div>
                <h2 className="theme-heading text-4xl md:text-5xl tracking-tight leading-[1.1] mb-8">
                  {siteText('layout/Footer', 'the')}{' '}
                  <span className="theme-heading-accent text-[var(--theme-primary)]">{siteText('layout/Footer', 'aesthetic')}</span> <br />{siteText('layout/Footer', 'standard')}</h2>
                <p className="max-w-md mx-auto xl:mx-0 text-[0.92rem] font-medium leading-relaxed opacity-70 mb-12">{siteText('layout/Footer', 'pioneering_clinical_precision_and_artist')}</p>
                <div className="flex flex-wrap gap-2.5 justify-center xl:justify-start">
                  {withExtras(siteText('layout/Footer', 'list_https_www_facebook_com_aestheticinstitut'), [{ icon: <Facebook size={16} /> }, { icon: <Instagram size={16} /> }, { icon: <Youtube size={16} /> }]).map((item, index) => (
                    <a
                      key={index}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--theme-border)] bg-white shadow-sm transition-all hover:-translate-y-1 hover:bg-[var(--theme-primary)] hover:text-white hover:shadow-lg"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="xl:col-span-2">
              <h4 className="theme-heading-accent text-2xl mb-8 text-[var(--theme-primary)]/90">{siteText('layout/Footer', 'discovery')}</h4>
              <ul className="space-y-5 text-[0.9rem] font-bold tracking-tight text-[var(--theme-text)]/80">
                {siteText('layout/Footer', 'home').map((item) => (
                  <li key={item}>
                    <Link
                      to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                      className="hover:text-[var(--theme-primary)] transition-all flex items-center group"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-[var(--theme-primary)] transition-all mr-0 group-hover:mr-2" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="xl:col-span-3">
              <h4 className="theme-heading-accent text-2xl mb-8 text-[var(--theme-primary)]/90">{siteText('layout/Footer', 'programs')}</h4>
              <ul className="space-y-4 text-[0.85rem] font-bold text-[var(--theme-text)]/70">
                {i.map((item, index) => (
                  <li key={index}>
                    <Link
                      to={`/courses/${item.slug}`}
                      className="hover:text-[var(--theme-primary)] transition-all line-clamp-1 group flex items-center"
                    >
                      <span className="h-1 w-1 rounded-full bg-[var(--theme-primary)]/20 mr-2 group-hover:bg-[var(--theme-primary)] transition-colors" />
                      {item.course_name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="xl:col-span-3">
              <div className="rounded-3xl border border-[var(--theme-primary)]/10 bg-[var(--theme-surface)]/30 p-8 shadow-inner relative">
                <h4 className="theme-heading-accent text-2xl mb-8 text-[var(--theme-primary)]">{siteText('layout/Footer', 'connect')}</h4>
                <div className="space-y-7">
                  <div className="flex gap-3.5">
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-white border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] shadow-sm">
                      <Phone size={16} />
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest opacity-40 mb-1">{siteText('layout/Footer', 'direct_lines')}</p>
                      <p className="text-[0.88rem] font-bold whitespace-nowrap">{siteText('layout/Footer', '91_99539_31000')}</p>
                      <p className="text-[0.88rem] font-bold whitespace-nowrap">{siteText('layout/Footer', '91_96252_43100')}</p>
                      <p className="text-[0.88rem] font-bold whitespace-nowrap">{siteText('layout/Footer', '91_98115_09654')}</p>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-white border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] shadow-sm">
                      <Mail size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-black uppercase tracking-widest opacity-40 mb-1">{siteText('layout/Footer', 'inquiries')}</p>
                      <p className="text-[0.88rem] font-bold">
                        {siteText('layout/Footer', 'aestheticinstitute')}{' '}
                        <br />{siteText('layout/Footer', 'india_gmail_com')}</p>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-white border border-[var(--theme-border)] flex items-center justify-center text-[var(--theme-primary)] shadow-sm">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest opacity-40 mb-1">{siteText('layout/Footer', 'location')}</p>
                      <p className="text-[0.8rem] font-medium leading-relaxed opacity-80 max-w-[200px] sm:max-w-none">
                        {siteText('layout/Footer', 'ae_192_shalimar_bagh')}{' '}
                        <br />
                        {' '}{siteText('layout/Footer', 'delhi_110088')}{' '}
                        <br className="sm:hidden" />
                        <span className="text-[11px] opacity-60 block mt-1 leading-snug">{siteText('layout/Footer', 'aesthetic_institute_of_india_dr')}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={openEnrollModal}
                  className="mt-10 flex w-full items-center justify-center h-12 rounded-xl bg-[var(--theme-primary)] text-white text-[10px] font-black tracking-[0.2em] shadow-lg hover:bg-[var(--theme-primary-dark)] hover:-translate-y-1 transition-all"
                >{siteText('layout/Footer', 'enroll_now')}</button>
              </div>
            </div>
          </div>
          <div className="mt-12 md:mt-16 pt-8 md:pt-10 border-t border-[var(--theme-border)]/40 flex flex-col xl:flex-row justify-between items-center gap-5 xl:gap-8">
            <p className="text-[9px] font-black tracking-[0.2em] md:tracking-[0.3em] xl:tracking-[0.25em] leading-loose text-[var(--theme-primary)]/50 uppercase text-center xl:text-left">
              <span className="inline-block">
                {'© '}
                {new Date().getFullYear()}
                {' '}{siteText('layout/Footer', 'aesthetic_institute_of_india')}
              </span>{' '}
              <span className="inline-block">{siteText('layout/Footer', 'all_rights_reserved')}</span>
              <span className="mx-2 opacity-40">·</span>
              <a
                href={siteText('layout/Footer', 'href_tomtolemon_com')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block whitespace-nowrap hover:underline transition-all"
              >
                {siteText('layout/Footer', 'design_strategy')} <span className="text-[var(--theme-primary)]">{siteText('layout/Footer', 'tomto_lemon')}</span>
              </a>
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-4 sm:gap-x-5 gap-y-3 text-[10px] font-bold tracking-[0.2em] text-[var(--theme-brown)]/50 uppercase shrink-0">
              <Link
                to="/verify-certificate"
                className="whitespace-nowrap hover:text-[var(--theme-primary)] transition-all"
              >{siteText('layout/Footer', 'verify_certificate')}</Link>
              <span className="opacity-20">/</span>
              <Link to="/privacy-policy" className="whitespace-nowrap hover:text-[var(--theme-primary)] transition-all">{siteText('layout/Footer', 'privacy')}</Link>
              <span className="opacity-20">/</span>
              <Link
                to="/terms-conditions"
                className="whitespace-nowrap hover:text-[var(--theme-primary)] transition-all"
              >{siteText('layout/Footer', 'terms')}</Link>
              <span className="opacity-20">/</span>
              <Link to="/refund-policy" className="whitespace-nowrap hover:text-[var(--theme-primary)] transition-all">{siteText('layout/Footer', 'refunds')}</Link>
            </div>
          </div>
        </div>
      </div>
      <button
        onClick={r}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-2xl border border-[var(--theme-border)] bg-white/60 backdrop-blur-md flex items-center justify-center hover:bg-[var(--theme-primary)] hover:text-white transition-all shadow-xl group"
        aria-label={siteText('layout/Footer', 'scroll_to_top')}
      >
        <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform text-[var(--theme-primary)] group-hover:text-white" />
      </button>
    </footer>
  );
};
