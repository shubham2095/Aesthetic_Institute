import { siteText } from '@/context/content.js';
export const MILESTONES = siteText('home/MilestonesSection', 'MILESTONES');
export const MilestonesSection = () => (
  <section className="relative pt-6 pb-16 md:pt-8 md:pb-16 bg-linear-to-b from-white via-[#fff9fb] to-[var(--theme-surface)] overflow-hidden">
    <style>{`
        @keyframes achievementsFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
          50% { transform: translate3d(18px, -16px, 0) rotate(8deg) scale(1.06); }
        }
        @keyframes achievementsFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg) scale(1); }
          50% { transform: translate3d(-16px, 18px, 0) rotate(-10deg) scale(1.04); }
        }
        @keyframes achievementsPulse {
          0%, 100% { transform: scaleX(1); opacity: 0.55; }
          50% { transform: scaleX(1.35); opacity: 1; }
        }
        .ach-bg-one { animation: achievementsFloatOne 13s ease-in-out infinite; }
        .ach-bg-two { animation: achievementsFloatTwo 15s ease-in-out infinite; }
        .ach-card:hover .ach-hover-line { animation: achievementsPulse 1.2s ease-in-out infinite; }
        .ach-card:hover .ach-flower {
          transform: rotate(18deg) scale(1.08);
          opacity: 1;
        }
      `}</style>
    <div className="ach-bg-one pointer-events-none absolute left-0 top-10 h-72 w-72 rounded-full bg-[var(--theme-primary)]/8 blur-3xl" />
    <div className="ach-bg-two pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
    <div className="pointer-events-none absolute left-8 top-28 opacity-35 ach-bg-one">
      <svg className="h-28 w-28 text-[var(--theme-primary)]/20" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="12" fill="currentColor" />
        <ellipse cx="60" cy="24" rx="14" ry="24" fill="currentColor" />
        <ellipse cx="60" cy="96" rx="14" ry="24" fill="currentColor" />
        <ellipse cx="24" cy="60" rx="24" ry="14" fill="currentColor" />
        <ellipse cx="96" cy="60" rx="24" ry="14" fill="currentColor" />
      </svg>
    </div>
    <div className="pointer-events-none absolute bottom-20 right-12 opacity-30 ach-bg-two">
      <svg className="h-32 w-32 text-[var(--theme-primary-soft)]/20" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="10" fill="currentColor" />
        <ellipse cx="60" cy="22" rx="12" ry="22" fill="currentColor" />
        <ellipse cx="60" cy="98" rx="12" ry="22" fill="currentColor" />
        <ellipse cx="22" cy="60" rx="22" ry="12" fill="currentColor" />
        <ellipse cx="98" cy="60" rx="22" ry="12" fill="currentColor" />
        <ellipse cx="34" cy="34" rx="16" ry="10" transform="rotate(-45 34 34)" fill="currentColor" />
        <ellipse cx="86" cy="34" rx="16" ry="10" transform="rotate(45 86 34)" fill="currentColor" />
        <ellipse cx="34" cy="86" rx="16" ry="10" transform="rotate(45 34 86)" fill="currentColor" />
        <ellipse cx="86" cy="86" rx="16" ry="10" transform="rotate(-45 86 86)" fill="currentColor" />
      </svg>
    </div>
    <div className="max-w-8xl mx-auto px-6 relative z-10">
      <div className="border-t-2 border-[var(--theme-primary)] pt-10 md:pt-12 mb-16 md:mb-20 text-center">
        <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
          <span className="theme-section-note !tracking-[0.28em]">{siteText('home/MilestonesSection', 'our_milestones')}</span>
        </div>
        <h2 className="text-6xl md:text-9xl font-black text-[var(--theme-primary)] tracking-tighter opacity-10 uppercase -mb-6 md:-mb-10 select-none">{siteText('home/MilestonesSection', 'milestones')}</h2>
        <h3 className="text-xl md:text-3xl xl:text-4xl font-extralight text-[var(--theme-text)] relative z-10 leading-[0.98] tracking-[-0.04em]">
          {siteText('home/MilestonesSection', 'our')}{' '}
          <span className="font-serif italic capitalize">{siteText('home/MilestonesSection', 'journeys_in_numbers')}</span>
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MILESTONES.map((item, index) => (
          <div
            key={index}
            className="ach-card relative overflow-hidden rounded-[30px] border border-[var(--theme-border)] bg-linear-to-b from-white via-[#fff9fb] to-[var(--theme-surface)] p-12 flex flex-col items-center justify-center text-center group hover:-translate-y-2 hover:border-[var(--theme-primary-soft)] hover:shadow-[0_28px_70px_rgba(90,16,35,0.14)] transition-all duration-700"
          >
            <div className="absolute inset-0 bg-linear-to-br from-[var(--theme-primary)]/5 via-transparent to-white/40 opacity-80" />
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[var(--theme-primary-soft)]/12 blur-3xl" />
            <div className="ach-flower pointer-events-none absolute right-5 top-5 opacity-35 transition-all duration-500">
              <svg className="h-12 w-12 text-[var(--theme-primary)]/20" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="10" fill="currentColor" />
                <ellipse cx="60" cy="28" rx="10" ry="18" fill="currentColor" />
                <ellipse cx="60" cy="92" rx="10" ry="18" fill="currentColor" />
                <ellipse cx="28" cy="60" rx="18" ry="10" fill="currentColor" />
                <ellipse cx="92" cy="60" rx="18" ry="10" fill="currentColor" />
              </svg>
            </div>
            <span className="relative z-10 text-[12px] md:text-[13px] font-black text-[var(--theme-primary)] mb-3 uppercase tracking-[0.28em] transition-colors">
              {item.label}
            </span>
            <div className="relative z-10 text-6xl md:text-7xl font-black text-[var(--theme-text)] mb-4 transition-colors tracking-tighter">
              {item.value}
              <span className="text-2xl text-[var(--theme-primary)]">+</span>
            </div>
            <div className="ach-hover-line relative z-10 h-px w-14 bg-[var(--theme-primary)]/25 mb-6 group-hover:w-24 transition-all" />
            <p className="relative z-10 text-[1.1rem] md:text-[1.2rem] font-semibold tracking-[-0.01em] text-[var(--theme-brown-soft)] transition-colors">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-16 flex justify-center">
        <div className="px-10 py-4 border border-[var(--theme-border)] rounded-full text-[14px] font-black tracking-[0.32em] text-[var(--theme-primary)] uppercase bg-white/90 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">{siteText('home/MilestonesSection', 'established_since_2010')}</div>
      </div>
    </div>
  </section>
);
export const MilestoneIconA = () => (
  <img loading="lazy" decoding="async"
    src={siteText('home/MilestonesSection', 'src_university_of_messina_png')}
    alt={siteText('home/MilestonesSection', 'university_of_messina')}
    className="aff-icon-svg w-[100px] h-[100px] object-contain relative z-10 transition-all duration-300 scale-[1.4]"
  />
);
export const MilestoneIconB = () => (
  <img loading="lazy" decoding="async"
    src={siteText('home/MilestonesSection', 'src_iso_logo_png')}
    alt={siteText('home/MilestonesSection', 'iso_9001')}
    className="aff-icon-svg w-[100px] h-[100px] object-contain relative z-10 transition-all duration-300 scale-[1.15]"
  />
);
export const MilestoneIconC = () => (
  <img loading="lazy" decoding="async"
    src={siteText('home/MilestonesSection', 'src_fist_logo_png')}
    alt={siteText('home/MilestonesSection', 'federation_of_international_skill_traini')}
    className="aff-icon-svg w-[100px] h-[100px] object-contain relative z-10 transition-all duration-300 scale-[1.4]"
  />
);
export const MilestoneIconD = () => (
  <img loading="lazy" decoding="async"
    src={siteText('home/MilestonesSection', 'src_skill_india_png')}
    alt={siteText('home/MilestonesSection', 'skill_india')}
    className="aff-icon-svg w-[60px] h-[60px] object-contain relative z-10 transition-all duration-300"
  />
);
export const MilestoneIconE = () => (
  <img loading="lazy" decoding="async"
    src={siteText('home/MilestonesSection', 'src_nsdc_png')}
    alt={siteText('home/MilestonesSection', 'nsdc_india')}
    className="aff-icon-svg w-[60px] h-[60px] object-contain relative z-10 transition-all duration-300"
  />
);
