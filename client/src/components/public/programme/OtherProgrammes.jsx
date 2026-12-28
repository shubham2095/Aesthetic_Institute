import { ArrowRight, CalendarDays, MapPin } from 'lucide-react';
import { Link } from 'react-router';
import { SectionHeading } from '@/components/public/programme/SectionHeading.jsx';
import { otherProgrammes } from '@/data/programmes.js';
import { siteText } from '@/context/content.js';
export const OtherProgrammes = ({ programme }) => {
  const r = otherProgrammes(programme.id);
  return (
    <section className="py-16 md:py-21">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading
          align="center"
          eyebrow={siteText('programme/OtherProgrammes', 'also_running_in_delhi')}
          title={siteText('programme/OtherProgrammes', 'other_programmes')}
          accent="this season"
          text={siteText('programme/OtherProgrammes', 'three_batches_run_back_to')}
        />
        <div className="mt-11 grid grid-cols-1 gap-7 md:grid-cols-2">
          {r.map((item) => (
            <article
              key={item.id}
              className="m26-reveal group flex flex-col overflow-hidden rounded-xl border border-[var(--theme-border)] bg-white shadow-[0_8px_20px_rgba(90,16,35,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#cbb0b8] hover:shadow-[0_30px_70px_rgba(90,16,35,0.16)] sm:flex-row"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-[var(--theme-surface)] sm:aspect-auto sm:w-44 sm:shrink-0">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col px-6 py-6">
                <h3 className="text-[1.05rem] font-extrabold leading-snug text-[var(--theme-text)]">{item.title}</h3>
                <div className="mt-3 flex flex-wrap gap-x-3.5 gap-y-2">
                  <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-[var(--theme-brown-soft)]">
                    <MapPin size={13} className="text-[var(--theme-primary-soft)]" aria-hidden />
                    {item.city}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-[var(--theme-brown-soft)]">
                    <CalendarDays size={13} className="text-[var(--theme-primary-soft)]" aria-hidden />
                    {item.dates}
                  </span>
                </div>
                <div className="mt-auto pt-5">
                  <Link
                    to={item.slug}
                    className="inline-flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.14em] text-[var(--theme-primary)]"
                  >
                    {siteText('programme/OtherProgrammes', 'view')}{' '}
                    {item.shortTitle}
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
