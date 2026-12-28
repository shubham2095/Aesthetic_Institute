import { CONTACT, PROGRAMME_SECTIONS, otherProgrammes } from '@/data/programmes.js';
import { Link } from 'react-router';
import { Mail, Menu, Phone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { siteText } from '@/context/content.js';
export const ProgrammeTopBar = ({ programme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!isOpen) return;
    const u = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', u);
    return () => document.removeEventListener('keydown', u);
  }, [isOpen]);
  const c = () => setIsOpen(false);
  const d = otherProgrammes(programme?.id);
  return (
    <header>
      <div className="border-b border-[var(--theme-border)] bg-[var(--theme-surface-soft)]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.72rem] font-semibold text-[var(--theme-brown-soft)] sm:text-[0.78rem]">
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--theme-primary)]"
            >
              <Mail size={13} className="shrink-0 text-[var(--theme-primary)]" aria-hidden />
              <span className="hidden sm:inline">{CONTACT.email}</span>
              <span className="sm:hidden">{siteText('programme/TopBar', 'email_us')}</span>
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[var(--theme-primary)]"
            >
              <Phone size={13} className="shrink-0 text-[var(--theme-primary)]" aria-hidden />
              {CONTACT.phone}
            </a>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <Link
              to="/faccon27"
              className="rounded-[5px] border border-[#e0bfc9] bg-linear-to-b from-white to-[#fdf3f6] px-4 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-[var(--theme-primary)] shadow-[0_8px_20px_rgba(90,16,35,0.06)] transition-transform duration-300 hover:-translate-y-0.5"
            >{siteText('programme/TopBar', 'faccon_2027')}</Link>
            <a
              href={siteText('programme/TopBar', 'href_smilingfaces_org_in')}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[5px] border border-[#e0bfc9] bg-linear-to-b from-white to-[#fdf3f6] px-4 py-1.5 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-[var(--theme-primary)] shadow-[0_8px_20px_rgba(90,16,35,0.06)] transition-transform duration-300 hover:-translate-y-0.5"
            >{siteText('programme/TopBar', 'smiling_faces')}</a>
          </div>
        </div>
      </div>
      <nav
        aria-label={`${programme?.shortTitle || 'Course'} page`}
        className="sticky top-0 z-50 border-b border-[var(--theme-border)] bg-white/94 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-5 px-4 py-3 sm:px-6">
          <Link to="/" className="shrink-0" aria-label={siteText('programme/TopBar', 'aesthetic_institute_of_india_home')}>
            <img
              src={siteText('programme/TopBar', 'src_logo_webp')}
              width={150}
              height={150}
              alt={siteText('programme/TopBar', 'aesthetic_institute_of_india_logo')}
              className="h-9 w-auto object-contain md:h-10"
            />
          </Link>
          <div className="hidden items-center gap-7 lg:flex">
            {PROGRAMME_SECTIONS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border-b-2 border-transparent pb-1 text-[0.72rem] font-extrabold uppercase tracking-[0.15em] text-[var(--theme-brown)] transition-colors duration-200 hover:border-[var(--theme-primary-soft)] hover:text-[var(--theme-primary)]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href="#enquiry"
              className="whitespace-nowrap rounded-md bg-[var(--theme-primary)] px-3.5 py-2.5 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-white shadow-[0_12px_26px_rgba(90,16,35,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--theme-primary-dark)] sm:px-6 sm:text-[0.7rem] sm:tracking-[0.16em]"
            >{siteText('programme/TopBar', 'enquire_now')}</a>
            <button
              type="button"
              onClick={() => setIsOpen((u) => !u)}
              aria-expanded={isOpen}
              aria-controls="mastership-mobile-menu"
              aria-label={isOpen ? siteText('programme/TopBar', 'close_menu') : siteText('programme/TopBar', 'open_menu')}
              className="rounded-md border border-[var(--theme-border)] p-2.5 text-[var(--theme-brown)] transition-colors hover:border-[var(--theme-primary)] hover:text-[var(--theme-primary)] lg:hidden"
            >
              {isOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
            </button>
          </div>
        </div>
        <div
          id="mastership-mobile-menu"
          ref={ref}
          hidden={!isOpen}
          className="border-t border-[var(--theme-border)] bg-white lg:hidden"
        >
          <ul className="mx-auto flex max-w-[1240px] flex-col px-4 py-2 sm:px-6">
            {PROGRAMME_SECTIONS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={c}
                  className="block border-b border-[var(--theme-border)]/70 py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.15em] text-[var(--theme-brown)] transition-colors hover:text-[var(--theme-primary)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
            {d.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.slug}
                  onClick={c}
                  className="block border-b border-[var(--theme-border)]/70 py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.15em] text-[var(--theme-primary)]"
                >
                  {item.shortTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/"
                onClick={c}
                className="block py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.15em] text-[var(--theme-brown-soft)]"
              >{siteText('programme/TopBar', 'back_to_main_site')}</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
