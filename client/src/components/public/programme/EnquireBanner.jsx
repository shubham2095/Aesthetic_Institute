import { CONTACT } from '@/data/programmes.js';
import { Phone } from 'lucide-react';
import { siteText } from '@/context/content.js';
export const EnquireBanner = ({ programme }) => (
  <section className="relative overflow-hidden bg-[var(--ink)] py-16 text-white md:py-18">
    <div
      aria-hidden
      className="pointer-events-none absolute -top-65 -left-30 h-155 w-155 rounded-full bg-[var(--theme-primary-soft)]/55 blur-[130px]"
    />
    <div
      aria-hidden
      className="pointer-events-none absolute -bottom-60 -right-25 h-115 w-115 rounded-full bg-[var(--gold)]/20 blur-[120px]"
    />
    <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.34em] text-[var(--gold-soft)]">
            {programme.city}
            {' · '}
            {programme.dates}
          </span>
          <h2 className="mt-3.5 text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-tight text-white">{siteText('programme/EnquireBanner', 'seats_fill_by_referral')}{' '}
            <span className="m26-serif font-medium italic text-[var(--gold-soft)]">{siteText('programme/EnquireBanner', 'long_before_the_batch_opens')}</span>
          </h2>
          <p className="mt-3.5 max-w-[56ch] font-light leading-[1.8] text-white/72">{siteText('programme/EnquireBanner', 'tell_us_this_batch_fits')}</p>
        </div>
        <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-linear-to-b from-[#b78c42] to-[#9a7332] px-8 py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_12px_26px_rgba(120,90,35,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
          >{siteText('programme/EnquireBanner', 'enquire_now')}</a>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 rounded-md border border-white/42 px-8 py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/12"
          >
            <Phone size={15} aria-hidden />
            {siteText('programme/EnquireBanner', 'call')}{' '}
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </div>
  </section>
);
