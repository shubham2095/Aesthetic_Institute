import { Check } from 'lucide-react';
import { SectionHeading } from '@/components/public/programme/SectionHeading.jsx';
import { siteText } from '@/context/content.js';
export const Highlights = ({ programme }) => (
  <section id="overview" className="scroll-mt-20 py-16 md:py-21">
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-14">
        <figure className="m26-reveal relative m-0 overflow-hidden rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] shadow-[0_18px_40px_rgba(90,16,35,0.10)]">
          <img
            src={programme.image}
            alt={programme.imageAlt}
            loading="lazy"
            decoding="async"
            className="aspect-4/3 w-full object-cover"
          />
          <figcaption
            className={`absolute left-4 top-4 rounded px-3 py-1.5 text-[0.6rem] font-extrabold uppercase tracking-[0.2em] text-white ${programme.badgeTone === 'gold' ? 'bg-linear-135 from-[#b78c42] to-[#8f6b2c]' : 'bg-[rgba(42,8,16,0.86)]'}`}
          >
            {programme.badge}
          </figcaption>
        </figure>
        <div>
          <SectionHeading
            eyebrow={siteText('programme/Highlights', 'programme_at_a_glance')}
            title={siteText('programme/Highlights', 'what_this_batch')}
            accent="actually covers"
            text={programme.heroIntro}
          />
          <ul className="m26-reveal mt-6 flex flex-col gap-3">
            {programme.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-[var(--theme-brown-soft)]"
              >
                <Check size={16} className="mt-0.5 shrink-0 text-[var(--gold)]" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
          <dl className="m26-reveal mt-7 divide-y divide-[var(--theme-border)] border-y border-[var(--theme-border)]">
            {programme.glance.map((item) => (
              <div key={item.label} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
                <dt className="text-[0.6rem] font-extrabold uppercase tracking-[0.22em] text-[#a2848d] sm:pt-1">
                  {item.label}
                </dt>
                <dd className="text-[0.88rem] leading-relaxed text-[var(--theme-brown-soft)]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </section>
);
