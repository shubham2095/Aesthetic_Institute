import { Award, Target } from 'lucide-react';
export const AboutHero = () => (
  <section className="relative overflow-hidden w-full h-auto lg:h-[85vh]">
    <style
      dangerouslySetInnerHTML={{
        __html: `
        @keyframes bgDriftHeroOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -20px, 0) scale(1.08); }
        }
        @keyframes bgDriftHeroTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-20px, 18px, 0) scale(1.06); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-glow-one {
          animation: bgDriftHeroOne 10s ease-in-out infinite;
        }
        .hero-glow-two {
          animation: bgDriftHeroTwo 12s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }
      `,
      }}
    />
    <div className="flex flex-col lg:block w-full h-full bg-white lg:bg-transparent">
      <div
        className="relative w-full h-[45vh] sm:h-[50vh] lg:h-full lg:absolute lg:inset-0 bg-cover bg-center shrink-0"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1600&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/10 lg:bg-black/50" />
        <div className="absolute inset-0 hidden lg:block bg-linear-to-r from-[#111111]/84 via-[#111111]/28 to-transparent" />
        <div className="absolute inset-0 hidden lg:block bg-linear-to-t from-black/44 via-transparent to-black/6" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white to-transparent lg:hidden" />
        <div className="hero-glow-one absolute -left-20 top-14 h-56 w-56 rounded-full bg-white/10 blur-3xl opacity-50 hidden lg:block" />
        <div className="hero-glow-two absolute bottom-10 right-12 h-72 w-72 rounded-full bg-(--theme-primary-soft)/10 blur-3xl opacity-50 hidden lg:block" />
      </div>
      <div className="relative z-10 flex h-full flex-1 flex-col justify-center px-5 py-10 sm:px-12 lg:px-20 max-w-8xl mx-auto bg-white lg:bg-transparent -mt-10 lg:mt-0 w-full">
        <div className="max-w-4xl animate-fade-in-up w-full text-center lg:text-left">
          <span className="inline-flex items-center rounded-full border border-[var(--theme-primary)]/20 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] lg:border-white/20 lg:bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.28em] lg:text-white/90 backdrop-blur-md">
            Our Legacy
          </span>
          <h1 className="mt-5 text-2xl md:text-5xl lg:text-6xl font-bold leading-[1.1] md:leading-[0.95] tracking-[-0.04em] text-gray-900 lg:text-white uppercase">
            {'Crafting the '}
            <span className="font-serif italic text-[var(--theme-primary)] lg:text-[var(--theme-primary-soft)] drop-shadow-xl">
              Future
            </span>{' '}
            <br className="hidden md:block" />
            of Aesthetic Medicine
          </h1>
          <p className="mt-5 max-w-2xl mx-auto lg:mx-0 text-[0.9rem] md:text-xl font-medium lg:font-light text-gray-700 lg:text-white/78 leading-relaxed">
            The Aesthetic Institute of India is not just a training center; it is an academic movement dedicated to
            bridging the gap between clinical excellence and creative artistry.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 max-w-xl mx-auto lg:mx-0">
            <div className="group rounded-[18px] border border-black/10 lg:border-white/15 bg-black/5 lg:bg-black/20 px-4 py-3 backdrop-blur-md shadow-sm lg:shadow-[0_20px_40px_rgba(0,0,0,0.15)] transition-all hover:bg-black/10 lg:hover:bg-white/10 lg:hover:border-[var(--theme-primary-soft)]/50 hover:-translate-y-1">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--theme-primary)]/10 lg:bg-white/10 ring-1 ring-[var(--theme-primary)]/20 lg:ring-white/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--theme-primary)] text-[var(--theme-primary)] lg:text-white group-hover:text-white">
                  <Award size={18} />
                </div>
                <div className="text-left">
                  <p className="text-[8px] font-black uppercase tracking-[0.28em] text-gray-500 lg:text-white/60">
                    Recognition
                  </p>
                  <span className="text-[13px] font-bold leading-tight tracking-[-0.01em] text-gray-900 lg:text-white mt-0.5 block">
                    University of Messina
                  </span>
                </div>
              </div>
            </div>
            <div className="group rounded-[18px] border border-black/10 lg:border-white/15 bg-black/5 lg:bg-black/20 px-4 py-3 backdrop-blur-md shadow-sm lg:shadow-[0_20px_40px_rgba(0,0,0,0.15)] transition-all hover:bg-black/10 lg:hover:bg-white/10 lg:hover:border-[var(--theme-primary-soft)]/50 hover:-translate-y-1">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--theme-primary)]/10 lg:bg-white/10 ring-1 ring-[var(--theme-primary)]/20 lg:ring-white/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--theme-primary)] text-[var(--theme-primary)] lg:text-white group-hover:text-white">
                  <Target size={18} />
                </div>
                <div className="text-left">
                  <p className="text-[8px] font-black uppercase tracking-[0.28em] text-gray-500 lg:text-white/60">
                    Approach
                  </p>
                  <span className="text-[13px] font-bold leading-tight tracking-[-0.01em] text-gray-900 lg:text-white mt-0.5 block">
                    Clinical Focus
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
