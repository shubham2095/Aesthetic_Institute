import { Award, BadgeCheck, Star, Trophy, Users } from 'lucide-react';
export const Journey = () => {
  const e = [
    {
      year: '2010',
      title: 'The Vision Begins',
      desc: 'Founded by Dr. Mridu Miglani with a mission to standardize aesthetic education in India.',
      icon: <Star size={20} />,
      position: 'left',
    },
    {
      year: '2015',
      title: 'University of Messina, Italy Affiliation',
      desc: 'Achieved international recognition, becoming a premier partner for University of Messina, Italy.',
      icon: (
        <img
          src="/university-of-messina.PNG"
          alt="University of Messina"
          className="w-[80px] h-[80px] object-contain scale-[1.5]"
        />
      ),
      position: 'right',
    },
    {
      year: '2018',
      title: '20+ Learning Hubs',
      desc: 'Expanded presence to over 20 major cities, providing hands-on training to thousands.',
      icon: <Users size={20} />,
      position: 'left',
    },
    {
      year: '2023',
      title: 'Excellence Award',
      desc: "Voted India's Leading Institute for Aesthetic Medicine & Clinical Cosmetology.",
      icon: <Trophy size={20} />,
      position: 'right',
    },
    {
      year: '2025',
      title: 'Skill India Affiliation',
      desc: 'Officially affiliated with Skill India, reinforcing our government-recognized vocational training excellence.',
      icon: <BadgeCheck size={20} />,
      position: 'left',
    },
  ];
  return (
    <section className="relative py-16 bg-(--theme-bg) overflow-hidden">
      <style>{`
                @keyframes whyBgFloatOne {
                  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
                  50% { transform: translate3d(18px, -16px, 0) scale(1.05); }
                }
                @keyframes whyBgFloatTwo {
                  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
                  50% { transform: translate3d(-14px, 18px, 0) scale(1.06); }
                }
                .wu-bg-one { animation: whyBgFloatOne 12s ease-in-out infinite; }
                .wu-bg-two { animation: whyBgFloatTwo 14s ease-in-out infinite; }
                .wu-petal-one { animation: whyBgFloatOne 10s ease-in-out infinite; }
                .wu-petal-two { animation: whyBgFloatTwo 12s ease-in-out infinite; }
                
                .milestone-card-hover:hover {
                    transform: translateY(-8px);
                    border-color: var(--theme-primary-soft);
                    box-shadow: 0 34px 80px rgba(90,16,35,0.12);
                }
            `}</style>
      <div className="wu-bg-one pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-(--theme-primary)/8 blur-3xl" />
      <div className="wu-bg-two pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-(--theme-primary-soft)/10 blur-3xl" />
      <div className="wu-petal-one pointer-events-none absolute left-10 top-28 opacity-30">
        <svg className="h-20 w-20 text-(--theme-primary)/20" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="8" fill="currentColor" />
          <ellipse cx="60" cy="26" rx="10" ry="22" fill="currentColor" />
          <ellipse cx="60" cy="94" rx="10" ry="22" fill="currentColor" />
          <ellipse cx="26" cy="60" rx="22" ry="10" fill="currentColor" />
          <ellipse cx="94" cy="60" rx="22" ry="10" fill="currentColor" />
        </svg>
      </div>
      <div className="max-w-8xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="mb-4 inline-flex items-center gap-3 rounded-full border border-(--theme-border) bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
            <p className="theme-section-note tracking-[0.28em]!">Our Journey</p>
          </div>
          <h2 className="theme-heading text-2xl md:text-5xl xl:text-6xl leading-[0.98] tracking-[-0.045em] mt-4">
            {'Institutional '}
            <span className="font-serif italic text-(--theme-primary-soft)">Milestones</span>
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-linear-to-b from-(--theme-border) via-(--theme-primary) to-(--theme-border) hidden md:block" />
          <div className="space-y-12 md:space-y-20">
            {e.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0 ${item.position === 'right' ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="w-full md:w-[45%] group">
                  <div
                    className={`milestone-card-hover relative p-8 md:p-10 bg-white border border-white/70 rounded-[30px] shadow-[0_20px_50px_rgba(90,16,35,0.05)] transition-all duration-500 ${item.position === 'left' ? 'text-right' : 'text-left'}`}
                  >
                    <div
                      className={`absolute top-0 w-20 h-px bg-linear-to-r from-transparent via-(--theme-primary)/35 to-transparent ${item.position === 'left' ? 'right-10' : 'left-10'}`}
                    />
                    <span className="text-3xl font-[Fraunces] italic text-(--theme-primary) mb-2 block">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-bold text-(--theme-text) uppercase tracking-wider mb-4">
                      {item.title}
                    </h3>
                    <p className="text-(--theme-brown-soft) text-base md:text-lg leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
                <div className="relative z-10 w-14 h-14 rounded-full bg-white border-4 border-(--theme-bg) shadow-xl flex items-center justify-center text-(--theme-primary) group-hover:scale-110 transition-transform">
                  <div className="absolute inset-0 rounded-full bg-(--theme-primary)/10 scale-0 group-hover:scale-100 transition-transform" />
                  {item.icon}
                </div>
                <div className="w-full md:w-[45%] hidden md:block" />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-24 text-center">
          <div className="inline-flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-white border border-(--theme-border) shadow-md animate-bounce">
              <Award size={24} className="text-(--theme-primary)" />
            </div>
            <p className="text-(--theme-brown-soft) text-[10px] font-black tracking-[0.3em] uppercase">
              Celebrating 15 Years of Excellence
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
