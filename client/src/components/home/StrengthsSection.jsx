import { Handshake } from 'lucide-react';
export const STRENGTHS = [
  {
    icon: (
      <img
        src="/university-of-messina.PNG"
        alt="University of Messina"
        className="w-[80px] h-[80px] object-contain scale-[1.5]"
      />
    ),
    title: 'University of Messina, Italy Affiliated',
    desc: 'Internationally accredited programs that give you a globally recognised qualification.',
  },
  {
    icon: '🏥',
    title: 'Live Patient Experience',
    desc: 'Hands-on training with live patients, supervised by master practitioners.',
  },
  {
    icon: <img src="/bwssc-logo.png" alt={'B&WSSC'} className="w-[80px] h-[80px] object-contain" />,
    title: 'B&WSSC Recognised',
    desc: 'State-approved institution operating to the highest standards of healthcare education.',
  },
  {
    icon: '🗺️',
    title: 'Pan-India Network',
    desc: 'Premier training locations across 20+ cities — bringing excellence to every corner of India.',
  },
  {
    icon: '👨‍⚕️',
    title: 'Expert Faculty',
    desc: 'Learn from practising physicians, cosmetic surgeons, and aesthetic dentists with decades of experience.',
  },
  {
    icon: <Handshake className="w-10 h-10" />,
    title: 'Career Support',
    desc: 'Post-certification guidance and placement support so your education translates to real success.',
  },
];
export const STRENGTH_STATS = [
  {
    num: '20+',
    label: 'Cities across India',
  },
  {
    num: 'University of Messina, Italy',
    label: 'Board Affiliated',
  },
  {
    num: 'Skill-Based Programs',
    label: 'Govt. Recognised',
  },
];
export const StrengthsSection = () => (
  <>
    <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

        @keyframes whyBgFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -16px, 0) scale(1.05); }
        }
        @keyframes whyBgFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-14px, 18px, 0) scale(1.06); }
        }

        .wu-card-bar::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--theme-primary-soft), var(--theme-primary), #b83f63);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
          border-radius: 24px 24px 0 0;
        }
        .wu-card-bar:hover::before { transform: scaleX(1); }
        .wu-card-bar:hover .wu-icon { transform: translateY(-4px) scale(1.08); }
        .wu-card-bar:hover .wu-num  { color: var(--theme-primary); }
        .wu-card-bar:hover .wu-chip { background: var(--theme-primary); color: white; border-color: var(--theme-primary); }
        .wu-card-bar:hover .wu-panel { transform: translateX(0); opacity: 1; }

        .wu-btn-shine {
          position: relative; overflow: hidden;
        }
        .wu-btn-shine::after {
          content: '';
          position: absolute; inset: 0;
          background: rgba(255,255,255,0.12);
          transform: translateX(-100%);
          transition: transform 0.4s ease;
        }
        .wu-btn-shine:hover::after { transform: translateX(0); }

        @keyframes wu-fade-up {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .wu-anim { opacity: 0; animation: wu-fade-up 0.6s ease forwards; }
        .wu-bg-one { animation: whyBgFloatOne 12s ease-in-out infinite; }
        .wu-bg-two { animation: whyBgFloatTwo 14s ease-in-out infinite; }
        .wu-petal-one { animation: whyBgFloatOne 10s ease-in-out infinite; }
        .wu-petal-two { animation: whyBgFloatTwo 12s ease-in-out infinite; }
      `}</style>
    <section className="relative bg-linear-to-b from-white via-[#fff9fb] to-[var(--theme-surface)] px-4 md:px-6 py-12 md:py-16 overflow-hidden">
      <div className="wu-bg-one pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[var(--theme-primary)]/8 blur-3xl" />
      <div className="wu-bg-two pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
      <div className="wu-petal-one pointer-events-none absolute left-10 top-28 opacity-30 z-0">
        <svg className="h-20 w-20 text-[var(--theme-primary)]/20" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="8" fill="currentColor" />
          <ellipse cx="60" cy="26" rx="10" ry="22" fill="currentColor" />
          <ellipse cx="60" cy="94" rx="10" ry="22" fill="currentColor" />
          <ellipse cx="26" cy="60" rx="22" ry="10" fill="currentColor" />
          <ellipse cx="94" cy="60" rx="22" ry="10" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12rem] md:text-[22rem] font-serif italic text-[var(--theme-primary)]/[0.03] select-none pointer-events-none z-0 whitespace-nowrap">
        Strengths
      </div>
      <div className="wu-petal-two pointer-events-none absolute right-16 bottom-28 opacity-25 z-0">
        <svg className="h-24 w-24 text-[var(--theme-primary-soft)]/20" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="8" fill="currentColor" />
          <ellipse cx="60" cy="28" rx="10" ry="20" fill="currentColor" />
          <ellipse cx="60" cy="92" rx="10" ry="20" fill="currentColor" />
          <ellipse cx="28" cy="60" rx="20" ry="10" fill="currentColor" />
          <ellipse cx="92" cy="60" rx="20" ry="10" fill="currentColor" />
        </svg>
      </div>
      <div
        className="wu-anim max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12 md:mb-16 relative z-10"
        style={{
          animationDelay: '0.1s',
        }}
      >
        <div className="lg:col-span-5 xl:col-span-4 text-center lg:text-left">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
            <p className="theme-section-note !tracking-[0.28em]">Our Unique Strengths</p>
          </div>
          <h2 className="theme-heading text-2xl md:text-4xl xl:text-5xl leading-[0.98] tracking-[-0.045em]">
            Why We Are
            <br />
            <em className="theme-heading-accent">The Right Choice</em>
          </h2>
        </div>
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-end gap-5">
          <p className="max-w-2xl text-sm md:text-base">
            Decades of expertise, internationally recognized standards, and a relentless commitment to your success.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 w-full">
            {STRENGTH_STATS.map(({ num, label }, index) => (
              <div key={index} className="border-l-2 border-[var(--theme-primary)] pl-4 min-w-0">
                <p className="font-[Fraunces] text-[24px] sm:text-[26px] md:text-[30px] lg:text-[34px] xl:text-[36px] font-normal text-[var(--theme-text)] leading-[1.1] md:leading-none pr-2 md:pr-0 break-words whitespace-normal">
                  {num}
                </p>
                <p className="mt-2 text-[10px] sm:text-[11px] md:text-[12px] xl:text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--theme-brown-soft)] break-words">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-8xl mx-auto mb-16 opacity-30 relative z-10 hidden md:block">
        <div className="h-px w-full bg-linear-to-r from-transparent via-[var(--theme-primary)]/40 to-transparent" />
      </div>
      <div className="max-w-8xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 relative z-10">
        {STRENGTHS.map(({ icon, title, desc }, index) => (
          <div
            key={index}
            className="wu-anim wu-card-bar relative rounded-[30px] border border-[var(--theme-border)] bg-white p-8 md:p-9 transition-all duration-500 hover:-translate-y-3 hover:border-[var(--theme-primary-soft)] hover:shadow-[0_34px_80px_rgba(90,16,35,0.18)] cursor-default overflow-hidden"
            style={{
              animationDelay: `${0.3 + index * 0.08}s`,
            }}
          >
            <div className="wu-panel pointer-events-none absolute inset-y-0 right-0 w-20 translate-x-full opacity-0 bg-linear-to-l from-[var(--theme-primary)]/10 to-transparent transition-all duration-500" />
            <div className="pointer-events-none absolute inset-x-6 top-6 h-px bg-linear-to-r from-transparent via-[var(--theme-primary)]/35 to-transparent opacity-70" />
            <div className="relative z-10 mb-5 flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="wu-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[1.75rem] shadow-[0_14px_30px_rgba(90,16,35,0.08)] transition-all duration-500">
                  {icon}
                </div>
                <h3 className="relative z-10 text-[1.2rem] md:text-[1.35rem] font-bold tracking-[-0.02em] text-[var(--theme-text)] leading-tight">
                  {title}
                </h3>
              </div>
              <span className="wu-num font-[Fraunces] text-[48px] font-light italic text-[var(--theme-primary)]/12 leading-none transition-colors duration-300">
                0{index + 1}
              </span>
            </div>
            <div className="relative z-10 mb-4">
              <span className="wu-chip inline-flex rounded-full border border-[var(--theme-border)] bg-white/90 px-3 py-1 text-[11px] font-black uppercase tracking-[0.22em] text-[var(--theme-primary)] transition-all duration-300">
                Premium Advantage
              </span>
            </div>
            <p className="relative z-10 text-[0.95rem] md:text-[1.05rem] font-medium leading-8 text-[var(--theme-brown-soft)]">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  </>
);
