import { ArrowRight, Award, CircleCheck, Heart, Lightbulb, UserCheck } from 'lucide-react';
export const Outreach = () => (
  <section className="relative py-16 bg-[var(--theme-bg)] overflow-hidden">
    <style>{`
        @keyframes aboutBgFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -18px, 0) scale(1.06); }
        }
        @keyframes aboutBgFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-18px, 14px, 0) scale(1.05); }
        }
        @keyframes flowerFloatRight {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(-10px, 12px, 0) rotate(-2deg); }
        }
        .about-bg-one { animation: aboutBgFloatOne 11s ease-in-out infinite; }
        .about-bg-two { animation: aboutBgFloatTwo 13s ease-in-out infinite; }
        .flower-right { animation: flowerFloatRight 16s ease-in-out infinite; transform-origin: top right; }
      `}</style>
    <div className="about-bg-one pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full bg-[var(--theme-primary)]/10 blur-3xl" />
    <div className="about-bg-two pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
    <div className="flower-right pointer-events-none absolute right-0 top-8 hidden h-[28rem] w-[22rem] opacity-30 lg:block">
      <svg viewBox="0 0 260 360" className="h-full w-full">
        <g fill="none" stroke="#c6b9bb" strokeWidth="1.2">
          <path d="M230 12 C198 60, 182 118, 154 176 C128 234, 96 286, 38 344" />
          <path d="M170 106 C190 98, 206 84, 226 62" />
          <path d="M156 138 C180 134, 204 122, 232 96" />
          <path d="M138 178 C166 174, 190 164, 220 140" />
          <path d="M118 220 C146 216, 170 206, 198 184" />
          <path d="M96 266 C122 262, 148 252, 178 230" />
        </g>
      </svg>
    </div>
    <div className="max-w-8xxl mx-auto px-6 relative z-10">
      <div className="text-center mb-20">
        <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
          <Award size={14} className="text-[var(--theme-primary)]" />
          <p className="theme-section-note !tracking-[0.28em]">{'Ethos & Outreach'}</p>
        </div>
        <h2 className="theme-heading text-2xl md:text-5xl xl:text-6xl leading-[0.98] tracking-[-0.045em]">
          {'Beyond '}
          <span className="font-serif italic text-[var(--theme-primary-soft)]">Training:</span> <br />
          {' Community & Impact'}
        </h2>
        <p className="mt-6 text-[var(--theme-brown-soft)] font-serif italic text-lg max-w-2xl mx-auto leading-relaxed">
          "Fostering professional growth and democratizing access to expert aesthetic care."
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-white/70 rounded-[40px] overflow-hidden shadow-[0_30px_80px_-15px_rgba(90,16,35,0.12)] divide-y lg:divide-y-0 lg:divide-x divide-[var(--theme-border)]">
        <div className="p-10 md:p-16 flex flex-col group bg-white hover:bg-(--theme-bg) transition-all duration-500">
          <div className="flex flex-col md:flex-row gap-6 mb-10 pb-10 border-b border-(--theme-border)/50">
            <div className="flex flex-col gap-2 md:w-2/3">
              <h4 className="text-[11px] font-black text-(--theme-primary) uppercase tracking-[0.2em]">
                Cosmetology Doctors Association
              </h4>
              <h3 className="text-3xl font-[Fraunces] text-(--theme-text) leading-tight">
                {'Elite Networking & '}
                <br />
                {' Professional Support'}
              </h3>
            </div>
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-(--theme-surface) text-(--theme-primary) ring-1 ring-(--theme-border) transition-all duration-500 group-hover:scale-110 group-hover:bg-[var(--theme-primary)] group-hover:text-white group-hover:shadow-lg shadow-inner">
              <Lightbulb size={32} />
            </div>
          </div>
          <p className="text-(--theme-brown-soft) text-lg leading-relaxed mb-12 grow font-medium">
            A distinguished, government-recognized independent organization. The CDA bridges qualified cosmetology
            doctors across India, fostering collaboration, professional growth, and innovation in the field.
          </p>
          <div className="space-y-4 mb-12">
            {[
              'Lifetime research Access',
              'Alumni Mentorship Network',
              'University of Messina, Italy Affiliate Status',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 text-xs font-bold tracking-widest text-(--theme-text) uppercase opacity-70 group-hover:opacity-100 group-hover:text-[var(--theme-primary)] transition-all"
              >
                {item.includes('Messina') ? (
                  <img
                    src="/university-of-messina.PNG"
                    alt="University of Messina"
                    className="w-12 h-12 object-contain"
                  />
                ) : (
                  <CircleCheck size={16} className="text-(--theme-primary)" />
                )}{' '}
                {item}
              </div>
            ))}
          </div>
          <button className="inline-flex items-center gap-3 text-sm font-black tracking-[0.25em] uppercase text-[var(--theme-primary)] transition-all hover:gap-5">
            {'Join the Association '}
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="p-10 md:p-16 flex flex-col group bg-[var(--theme-surface)]/30 hover:bg-white transition-all duration-500">
          <div className="flex flex-col md:flex-row gap-6 mb-10 pb-10 border-b border-[var(--theme-border)]/50">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-[var(--theme-primary)] ring-1 ring-[var(--theme-border)] transition-all duration-500 group-hover:scale-110 group-hover:bg-[var(--theme-primary)] group-hover:text-white group-hover:shadow-lg shadow-inner order-2 md:order-1">
              <Heart size={32} />
            </div>
            <div className="flex flex-col gap-2 md:w-2/3 md:text-right order-1 md:order-2">
              <h4 className="text-[11px] font-black text-[var(--theme-primary)] uppercase tracking-[0.2em]">
                Corporate Social Responsibility
              </h4>
              <h3 className="text-3xl font-[Fraunces] text-[var(--theme-text)] leading-tight">
                {'Accessible Care & '}
                <br />
                {' Trainee Integration'}
              </h3>
            </div>
          </div>
          <p className="text-[var(--theme-brown-soft)] text-lg leading-relaxed mb-12 grow font-medium md:text-right">
            Our core commitment is deeply embedded in community well-being. By integrating outreach clinics into our
            training, we provide free aesthetic treatments to underserved individuals while honing our students’
            practical skills under expert guidance.
          </p>
          <div className="space-y-4 mb-12 md:text-right flex flex-col items-start md:items-end">
            <div className="flex items-center gap-3 group-hover:translate-x-[-8px] transition-transform duration-500">
              <UserCheck size={20} className="text-[var(--theme-primary)]" />
              <span className="text-xl font-[Fraunces] italic text-[var(--theme-text)]">
                200+ Free Treatments Monthly
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold tracking-widest text-[var(--theme-text)] uppercase opacity-70 group-hover:opacity-100 group-hover:text-[var(--theme-primary)] transition-all md:flex-row-reverse">
              <Award size={16} className="text-[var(--theme-primary)]" />
              <span>Skill enhancement on live patients</span>
            </div>
          </div>
          <button className="inline-flex items-center gap-3 text-sm font-black tracking-[0.25em] uppercase text-[var(--theme-primary)] transition-all hover:gap-5 md:flex-row-reverse mx-auto md:mx-0">
            <ArrowRight size={18} className="transform rotate-180 md:rotate-0" />
            {' Support Our Outreach'}
          </button>
        </div>
      </div>
    </div>
  </section>
);
