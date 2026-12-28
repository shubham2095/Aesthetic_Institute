import { CalendarDays, Check, Clock, MapPin } from 'lucide-react';
import { LeadForm } from '@/components/public/programme/LeadForm.jsx';
import { siteText, withExtras } from '@/context/content.js';
export const ProgrammeHero = ({ programme }) => (
  <section className="relative overflow-hidden bg-[var(--ink)] text-white">
    <div className="absolute inset-0">
      <img
        src={siteText('programme/ProgrammeHero', 'src_img_2153_min_2_scaled')}
        alt={siteText('programme/ProgrammeHero', 'aesthetic_institute_of_india_clinical')}
        className="h-full w-full object-cover opacity-40"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <div className="absolute inset-0 bg-linear-100 from-[#1c060d]/96 via-[#2a0810]/88 to-[#3a0c18]/55" />
    </div>
    <div
      aria-hidden
      className="pointer-events-none absolute -top-45 -right-20 h-130 w-130 rounded-full bg-[var(--gold)]/20 blur-[120px]"
    />
    <div
      aria-hidden
      className="pointer-events-none absolute -bottom-55 -left-35 h-130 w-130 rounded-full bg-[var(--theme-primary-soft)]/50 blur-[120px]"
    />
    <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.78fr)] lg:gap-14 lg:py-18">
        <div>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-[var(--gold-soft)]/40 bg-[var(--gold-soft)]/12 px-4 py-2 text-[0.63rem] font-extrabold uppercase tracking-[0.28em] text-[#e8d3a6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-soft)]" aria-hidden />
            {programme.city}
            {' · '}
            {programme.duration}
            {' '}{siteText('programme/ProgrammeHero', '2026')}
          </span>
          <h1 className="mt-5 text-[clamp(2.05rem,4.4vw,3.55rem)] font-extrabold uppercase leading-[1.04] tracking-[-0.035em] text-white">
            {programme.heroHeadline}
            <span className="m26-serif mt-1 block text-[clamp(1.45rem,2.9vw,2.35rem)] font-medium normal-case italic tracking-[-0.01em] text-[var(--gold-soft)]">
              {programme.heroAccent}
            </span>
          </h1>
          <p className="mt-5 max-w-[52ch] text-[1.02rem] font-light leading-[1.75] text-white/78">
            {programme.heroIntro}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {programme.chips.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-[0.7rem] font-bold text-white/90"
              >
                <Check size={14} className="text-[var(--gold-soft)]" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <dl className="mt-7 grid grid-cols-1 border-y border-white/15 sm:grid-cols-3">
            {withExtras(siteText('programme/ProgrammeHero', 'list_batch_dates'), [{ icon: CalendarDays, value: programme.dates }, { icon: Clock, value: programme.duration }, { icon: MapPin, value: `${programme.city} campus` }]).map(({ icon: Icon3, label, value }, index) => (
              <div
                key={label}
                className={`py-4 sm:pr-5 ${index > 0 ? 'sm:pl-5' : ''} ${index < 2 ? 'border-b border-white/12 sm:border-b-0 sm:border-r' : ''}`}
              >
                <dt className="flex items-center gap-1.5 text-[0.6rem] font-extrabold uppercase tracking-[0.2em] text-[#e8d3a6]/85">
                  <Icon3 size={12} aria-hidden />
                  {label}
                </dt>
                <dd className="m26-serif mt-1.5 text-[1.28rem] leading-tight text-white">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <a
              href="#curriculum"
              className="inline-flex items-center justify-center rounded-md bg-linear-to-b from-[#b78c42] to-[#9a7332] px-8 py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_12px_26px_rgba(120,90,35,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
            >{siteText('programme/ProgrammeHero', 'see_the_curriculum')}</a>
            <a
              href="#overview"
              className="inline-flex items-center justify-center rounded-md border border-white/42 px-8 py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/12"
            >{siteText('programme/ProgrammeHero', 'programme_overview')}</a>
          </div>
        </div>
        <aside
          id="enquiry"
          className="w-full max-w-[520px] scroll-mt-24 overflow-hidden rounded-[14px] border border-white/60 bg-white text-[var(--theme-text)] shadow-[0_34px_80px_rgba(12,3,7,0.5)] lg:max-w-none"
        >
          <div className="relative bg-linear-135 from-[var(--theme-primary)] to-[var(--theme-primary-dark)] px-5 pt-6 pb-5 text-white sm:px-7">
            <span className="text-[0.66rem] font-extrabold uppercase tracking-[0.34em] text-[var(--gold-soft)]">{siteText('programme/ProgrammeHero', 'limited_seats')}</span>
            <h2 className="mt-2 text-[1.42rem] font-bold tracking-[-0.02em] text-white">{siteText('programme/ProgrammeHero', 'reserve_your_seat')}</h2>
            <p className="mt-2 text-[0.82rem] font-light text-white/72">{siteText('programme/ProgrammeHero', 'share_three_details_an_academic')}</p>
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-[var(--gold)] via-[var(--gold-soft)] to-transparent"
            />
          </div>
          <div className="px-5 pt-6 pb-6 sm:px-7">
            <LeadForm
              variant="hero"
              formId="hero-enquiry"
              submitLabel={siteText('programme/ProgrammeHero', 'request_a_call_back')}
              programme={programme}
              sourceNote="hero form"
            />
          </div>
          <p className="flex items-center justify-center gap-2 border-t border-[#ece0c9] bg-[var(--gold-wash)] px-5 py-3 text-center text-[0.7rem] font-bold uppercase tracking-[0.1em] text-[#7d5f24]">
            <Clock size={13} className="shrink-0" aria-hidden />{siteText('programme/ProgrammeHero', 'batches_close_10_days_before')}</p>
        </aside>
      </div>
    </div>
  </section>
);
