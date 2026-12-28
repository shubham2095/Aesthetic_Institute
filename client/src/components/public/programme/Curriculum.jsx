import { BulletList } from '@/components/public/programme/BulletList.jsx';
import { SectionHeading } from '@/components/public/programme/SectionHeading.jsx';
import { siteText } from '@/context/content.js';
export const ProgrammeCurriculum = ({ programme }) => (
  <section id="curriculum" className="scroll-mt-20 bg-[var(--theme-surface)] py-16 md:py-21">
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
      <SectionHeading
        eyebrow={`${programme.duration} in Delhi`}
        title={siteText('programme/Curriculum', 'what_you_actually_do')}
        accent={programme.layout === 'columns' ? 'module by module' : 'day by day'}
        text={siteText('programme/Curriculum', 'no_filler_theory_blocks_each')}
      />
      <div className="m26-reveal mt-7 flex flex-wrap gap-2.5">
        <span className="inline-flex items-center rounded-full border border-[var(--theme-primary)] bg-[var(--theme-primary)] px-4 py-2 text-[0.72rem] font-bold text-white">
          {programme.dates}
        </span>
        <span className="inline-flex items-center rounded-full border border-[var(--theme-border)] bg-white px-4 py-2 text-[0.72rem] font-bold text-[var(--theme-brown-soft)]">
          {programme.city}
          {' · '}
          {programme.duration}
        </span>
        <span className="inline-flex items-center rounded-full border border-[var(--theme-border)] bg-white px-4 py-2 text-[0.72rem] font-bold text-[var(--theme-brown-soft)]">{siteText('programme/Curriculum', 'live_model_hands_on')}</span>
        {programme.goldPill && (
          <span className="inline-flex items-center rounded-full border border-[#ecdfc6] bg-[var(--gold-wash)] px-4 py-2 text-[0.72rem] font-bold text-[#7d5f24]">
            {programme.goldPill}
          </span>
        )}
      </div>
      <div
        className={`mt-8 grid grid-cols-1 gap-5 ${programme.layout === 'columns' ? 'md:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-4'}`}
      >
        {programme.modules.map((item) => (
          <div
            key={item.label}
            className="m26-reveal flex flex-col rounded-[10px] border border-[var(--theme-border)] bg-white px-6 py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(90,16,35,0.10)]"
          >
            <span className="m26-serif text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-[var(--theme-primary-soft)]">
              {item.label}
            </span>
            <h3 className="mt-2 text-[1rem] font-extrabold leading-snug text-[var(--theme-text)]">{item.title}</h3>
            <BulletList items={item.items} twoColumn={programme.layout === 'columns'} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
