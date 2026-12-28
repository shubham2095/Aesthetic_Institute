export const CorePurpose = () => (
  <section className="relative py-16 bg-(--theme-bg) overflow-hidden">
    <style>{`
        @keyframes aboutBgFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -18px, 0) scale(1.06); }
        }
        @keyframes aboutBgFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-18px, 14px, 0) scale(1.05); }
        }
        @keyframes aboutBgFloatThree {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(14px, 18px, 0) scale(1.08); }
        }
        @keyframes flowerFloatLeft {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(10px, 14px, 0) rotate(2deg); }
        }
        @keyframes flowerFloatRight {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(-10px, 12px, 0) rotate(-2deg); }
        }
        @keyframes overviewRise {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .about-bg-one { animation: aboutBgFloatOne 11s ease-in-out infinite; }
        .about-bg-two { animation: aboutBgFloatTwo 13s ease-in-out infinite; }
        .about-bg-three { animation: aboutBgFloatThree 15s ease-in-out infinite; }
        .flower-left { animation: flowerFloatLeft 14s ease-in-out infinite; transform-origin: top left; }
        .flower-right { animation: flowerFloatRight 16s ease-in-out infinite; transform-origin: top right; }
        .overview-rise {
          opacity: 0;
          animation: overviewRise 0.85s ease forwards;
        }
        .overview-mini-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 18px 42px rgba(90,16,35,0.12);
          border-color: rgba(122,27,52,0.28);
        }
      `}</style>
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,241,243,0.88))]" />
    <div className="about-bg-one pointer-events-none absolute -top-20 -left-16 h-72 w-72 rounded-full bg-(--theme-primary)/10 blur-3xl" />
    <div className="about-bg-two pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-(--theme-primary-soft)/10 blur-3xl" />
    <div className="about-bg-three pointer-events-none absolute top-1/3 right-1/4 h-56 w-56 rounded-full bg-(--theme-primary)/8 blur-3xl" />
    <div className="flower-left pointer-events-none absolute left-0 top-0 h-104 w-104 opacity-40">
      <svg viewBox="0 0 320 320" className="h-full w-full">
        <g fill="none" stroke="#b6a8aa" strokeWidth="1.3" opacity="0.8">
          <path d="M40 28 C84 78, 104 128, 134 188 C154 226, 178 264, 214 312" />
          <path d="M108 120 C82 112, 70 92, 52 72" />
          <path d="M122 146 C88 142, 66 128, 42 108" />
          <path d="M144 186 C114 184, 88 170, 62 146" />
          <path d="M168 222 C138 220, 116 208, 86 186" />
          <path d="M194 258 C166 258, 142 246, 114 224" />
          <path d="M118 118 C134 98, 154 86, 182 78" />
          <path d="M138 150 C160 132, 188 120, 218 114" />
          <path d="M156 188 C184 176, 210 168, 242 166" />
        </g>
      </svg>
    </div>
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div
        className="mb-14 text-center overview-rise"
        style={{
          animationDelay: '0.1s',
        }}
      >
        <span className="inline-flex rounded-full border border-[var(--theme-border)] bg-white/90 px-5 py-2 text-[11px] font-black uppercase tracking-[0.34em] text-[var(--theme-primary-soft)] backdrop-blur-md">
          Our Core Purpose
        </span>
        <h2 className="theme-heading mt-6 text-2xl md:text-4xl xl:text-5xl text-[var(--theme-text)] leading-[0.98] tracking-[-0.04em]">
          {'Advancing '}
          <span className="font-serif italic text-[var(--theme-primary-soft)]">Clinical Excellence</span> <br />
          Through Beauty Science
        </h2>
        <p className="mx-auto mt-6 max-w-4xl text-[1.1rem] md:text-[1.35rem] leading-8 md:leading-10 text-[var(--theme-brown-soft)]">
          A luxury learning environment built to shape confident aesthetic professionals with precision, ethics, and
          real-world expertise.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        <div
          className="overview-rise relative h-full"
          style={{
            animationDelay: '0.2s',
          }}
        >
          <div className="h-full rounded-[2.2rem] border border-white/70 bg-white/80 p-8 md:p-10 backdrop-blur-md shadow-[0_24px_70px_rgba(90,16,35,0.10)] flex flex-col transition-transform duration-500 hover:-translate-y-2">
            <div className="mb-6 inline-flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary-soft)]">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[var(--theme-text)]">Our Vision</h3>
            </div>
            <p className="text-[1.05rem] md:text-[1.15rem] font-medium leading-8 text-[var(--theme-brown-soft)] flex-grow text-justify">
              Our vision is to become India’s top institute for facial aesthetics, leading in training, innovation, and
              ethical practices. We strive to set new benchmarks in aesthetic education, ensuring excellence in every
              aspect. Through advanced techniques and expert guidance, we aim to empower professionals with the best
              skills. Our commitment to ethical and innovative practices ensures safe and effective treatments. We
              envision a future where our institute shapes the standards of facial aesthetics across the country.
            </p>
          </div>
        </div>
        <div
          className="overview-rise relative h-full"
          style={{
            animationDelay: '0.3s',
          }}
        >
          <div className="h-full rounded-[2.2rem] border border-white/70 bg-white/80 p-8 md:p-10 backdrop-blur-md shadow-[0_24px_70px_rgba(90,16,35,0.10)] flex flex-col transition-transform duration-500 hover:-translate-y-2">
            <div className="mb-6 inline-flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary-soft)]">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-[var(--theme-text)]">Our Mission</h3>
            </div>
            <p className="text-[1.05rem] md:text-[1.15rem] font-medium leading-8 text-[var(--theme-brown-soft)] flex-grow text-justify">
              Our mission is to provide high-quality, hands-on training in aesthetic medicine, ensuring professionals
              gain both theoretical knowledge and practical expertise. We aim to equip medical professionals with the
              skills needed to excel in facial aesthetics, helping them master advanced techniques with confidence.
              Committed to safety and ethics, we promote evidence-based aesthetic practices in India and beyond. By
              maintaining high standards in education and innovation, we strive to shape the future of aesthetic
              medicine with integrity and excellence.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
