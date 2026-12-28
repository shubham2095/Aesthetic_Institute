import { CONTACT, PROGRAMMES } from '@/data/programmes.js';
import { Facebook, Instagram, Youtube } from '@/components/icons/brand';
import { Link } from 'react-router';
export const SOCIAL_LINKS = [
  {
    icon: Facebook,
    href: CONTACT.socials.facebook,
    label: 'Facebook',
  },
  {
    icon: Instagram,
    href: CONTACT.socials.instagram,
    label: 'Instagram',
  },
  {
    icon: Youtube,
    href: CONTACT.socials.youtube,
    label: 'YouTube',
  },
];
export const FOOTER_LINKS = [
  {
    label: 'About the Institute',
    to: '/about',
  },
  {
    label: 'All Courses',
    to: '/courses',
  },
  {
    label: 'Testimonials',
    to: '/testimonials',
  },
  {
    label: 'Contact',
    to: '/contact',
  },
];
export const ProgrammeFooter = () => (
  <footer className="border-t-4 border-[var(--theme-primary)] bg-linear-to-b from-[#fdfbf9] to-[#f2e8ea] pt-14">
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-11">
        <div>
          <img
            src="/home1/logo.webp"
            width={150}
            height={150}
            alt="Aesthetic Institute of India logo"
            className="mb-5 h-11 w-auto object-contain"
          />
          <p className="max-w-[38ch] text-[0.86rem] leading-[1.8] text-[var(--theme-brown-soft)]">
            Pioneering clinical precision and artistic mastery. Training doctors, dentists and nurses in aesthetic
            medicine since 2010.
          </p>
          <div className="mt-5 flex gap-2.5">
            {SOCIAL_LINKS.map(({ icon: Icon7, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-[9px] border border-[var(--theme-border)] bg-white text-[var(--theme-primary)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--theme-primary)] hover:text-white"
              >
                <Icon7 size={17} aria-hidden />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-[var(--theme-primary)]">
            Programmes
          </h3>
          <ul className="flex flex-col gap-2.5">
            {PROGRAMMES.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.slug}
                  className="text-[0.85rem] text-[var(--theme-brown-soft)] transition-colors hover:text-[var(--theme-primary)]"
                >
                  {item.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-[var(--theme-primary)]">
            Institute
          </h3>
          <ul className="flex flex-col gap-2.5">
            {FOOTER_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-[0.85rem] text-[var(--theme-brown-soft)] transition-colors hover:text-[var(--theme-primary)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-[var(--theme-primary)]">
            Delhi Campus
          </h3>
          <ul className="flex flex-col gap-2.5 text-[0.85rem] text-[var(--theme-brown-soft)]">
            <li>{CONTACT.address}</li>
            <li>
              <a href={CONTACT.phoneHref} className="transition-colors hover:text-[var(--theme-primary)]">
                {CONTACT.phone}
              </a>
            </li>
            <li className="break-words">
              <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-[var(--theme-primary)]">
                {CONTACT.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--theme-border)] py-6 text-[0.76rem] text-[var(--theme-brown-soft)]">
        <span>
          {'© '}
          {new Date().getFullYear()}
          {' Aesthetic Institute of India. All rights reserved.'}
          <span aria-hidden className="mx-2">
            ·
          </span>
          Made by{' '}
          <a
            href="https://tomtolemon.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--theme-primary)] hover:underline"
          >
            TL
          </a>
        </span>
        <span className="flex flex-wrap gap-x-2 gap-y-1">
          <Link to="/privacy-policy" className="hover:text-[var(--theme-primary)]">
            Privacy Policy
          </Link>
          <span aria-hidden>·</span>
          <Link to="/terms-conditions" className="hover:text-[var(--theme-primary)]">
            {'Terms & Conditions'}
          </Link>
          <span aria-hidden>·</span>
          <Link to="/refund-policy" className="hover:text-[var(--theme-primary)]">
            Refund Policy
          </Link>
        </span>
      </div>
    </div>
  </footer>
);
