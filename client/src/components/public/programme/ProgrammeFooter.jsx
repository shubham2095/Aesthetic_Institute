import { CONTACT, PROGRAMMES } from '@/data/programmes.js';
import { Facebook, Instagram, Youtube } from '@/components/public/icons/brand';
import { Link } from 'react-router';
import { siteText, withExtras } from '@/context/content.js';
export const SOCIAL_LINKS = withExtras(siteText('programme/ProgrammeFooter', 'SOCIAL_LINKS'), [{ icon: Facebook, href: CONTACT.socials.facebook }, { icon: Instagram, href: CONTACT.socials.instagram }, { icon: Youtube, href: CONTACT.socials.youtube }]);
export const FOOTER_LINKS = siteText('programme/ProgrammeFooter', 'FOOTER_LINKS');
export const ProgrammeFooter = () => (
  <footer className="border-t-4 border-[var(--theme-primary)] bg-linear-to-b from-[#fdfbf9] to-[#f2e8ea] pt-14">
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:gap-11">
        <div>
          <img loading="lazy" decoding="async"
            src={siteText('programme/ProgrammeFooter', 'src_logo_webp')}
            width={150}
            height={150}
            alt={siteText('programme/ProgrammeFooter', 'aesthetic_institute_of_india_logo')}
            className="mb-5 h-11 w-auto object-contain"
          />
          <p className="max-w-[38ch] text-[0.86rem] leading-[1.8] text-[var(--theme-brown-soft)]">{siteText('programme/ProgrammeFooter', 'pioneering_clinical_precision_and_artist')}</p>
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
          <h3 className="mb-4 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-[var(--theme-primary)]">{siteText('programme/ProgrammeFooter', 'programmes')}</h3>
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
          <h3 className="mb-4 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-[var(--theme-primary)]">{siteText('programme/ProgrammeFooter', 'institute')}</h3>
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
          <h3 className="mb-4 text-[0.68rem] font-extrabold uppercase tracking-[0.24em] text-[var(--theme-primary)]">{siteText('programme/ProgrammeFooter', 'delhi_campus')}</h3>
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
          {' '}{siteText('programme/ProgrammeFooter', 'aesthetic_institute_of_india_all')}
          <span aria-hidden className="mx-2">
            ·
          </span>{siteText('programme/ProgrammeFooter', 'made_by')}{' '}
          <a
            href={siteText('programme/ProgrammeFooter', 'href_tomtolemon_com')}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--theme-primary)] hover:underline"
          >{siteText('programme/ProgrammeFooter', 'tl')}</a>
        </span>
        <span className="flex flex-wrap gap-x-2 gap-y-1">
          <Link to="/privacy-policy" className="hover:text-[var(--theme-primary)]">{siteText('programme/ProgrammeFooter', 'privacy_policy')}</Link>
          <span aria-hidden>·</span>
          <Link to="/terms-conditions" className="hover:text-[var(--theme-primary)]">
            {siteText('programme/ProgrammeFooter', 'terms_conditions')}
          </Link>
          <span aria-hidden>·</span>
          <Link to="/refund-policy" className="hover:text-[var(--theme-primary)]">{siteText('programme/ProgrammeFooter', 'refund_policy')}</Link>
        </span>
      </div>
    </div>
  </footer>
);
