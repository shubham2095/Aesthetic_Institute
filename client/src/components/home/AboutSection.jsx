import { ArrowRight, Award, Sparkles } from 'lucide-react';
export const AboutSection = () => (
  <section className="relative py-12 md:py-12 lg:py-12 bg-[var(--theme-bg)] overflow-hidden">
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
        @keyframes aboutImageLift {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes flowerFloatLeft {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(10px, 14px, 0) rotate(2deg); }
        }
        @keyframes flowerFloatRight {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(-10px, 12px, 0) rotate(-2deg); }
        }
        .about-bg-one { animation: aboutBgFloatOne 11s ease-in-out infinite; }
        .about-bg-two { animation: aboutBgFloatTwo 13s ease-in-out infinite; }
        .about-bg-three { animation: aboutBgFloatThree 15s ease-in-out infinite; }
        .about-image-lift { animation: aboutImageLift 7s ease-in-out infinite; }
        .flower-left { animation: flowerFloatLeft 14s ease-in-out infinite; transform-origin: top left; }
        .flower-right { animation: flowerFloatRight 16s ease-in-out infinite; transform-origin: top right; }
      `}</style>
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(247,241,243,0.88))]" />
    <div className="pointer-events-none absolute -left-8 top-0 h-48 w-48 md:h-72 md:w-72 rounded-full bg-[#f8d8dc]/35 blur-3xl" />
    <div className="pointer-events-none absolute left-10 top-8 h-40 w-40 md:h-56 md:w-56 rounded-full bg-[#f4ece3]/85 blur-2xl opacity-80" />
    <div className="pointer-events-none absolute right-0 top-6 h-48 w-48 md:h-72 md:w-72 rounded-full bg-[#f7efe6]/65 blur-3xl" />
    <div className="about-bg-one pointer-events-none absolute -top-20 -left-16 h-48 w-48 md:h-72 md:w-72 rounded-full bg-[var(--theme-primary)]/10 blur-3xl" />
    <div className="about-bg-two pointer-events-none absolute bottom-0 right-0 h-56 w-56 md:h-80 md:w-80 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
    <div className="about-bg-three pointer-events-none absolute top-1/3 right-1/4 h-32 w-32 md:h-56 md:w-56 rounded-full bg-[var(--theme-primary)]/8 blur-3xl" />
    <div className="flower-left pointer-events-none absolute left-0 top-0 h-[18rem] w-[18rem] md:h-[26rem] md:w-[26rem] opacity-30 md:opacity-40">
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
    <div className="flower-right pointer-events-none absolute right-0 top-8 hidden h-112 w-88 opacity-20 lg:block lg:opacity-30">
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
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid grid-cols-1 xl:grid-cols-[0.85fr_1.15fr] items-center gap-y-8 xl:gap-x-16">
        <div className="flex justify-center xl:justify-start">
          <div className="about-image-lift relative group w-full max-w-[20rem] sm:max-w-[28rem] md:max-w-[32rem] xl:max-w-none">
            <div className="absolute -inset-2 rounded-[2.2rem] bg-linear-to-br from-[var(--theme-primary)]/10 to-[var(--theme-primary-soft)]/10 blur-xl" />
            <div className="relative overflow-hidden rounded-4xl border border-white/70 bg-white p-2 shadow-[0_24px_60px_rgba(25,7,13,0.14)]">
              <img
                src="/home-page.jpeg"
                className="h-[20rem] sm:h-[28rem] md:h-[34rem] xl:h-[38rem] w-full rounded-3xl object-cover object-[center_35%] transition-transform duration-700 group-hover:scale-105"
                alt="About Us"
              />
              <div className="absolute inset-2 rounded-3xl bg-linear-to-t from-[var(--theme-text)]/18 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-6 left-1/2 xl:left-0 xl:translate-x-12 -translate-x-1/2 rounded-full border border-[var(--theme-border)] bg-white/95 px-6 py-3 shadow-[0_10px_24px_rgba(25,7,13,0.1)] backdrop-blur-sm z-20">
              <span className="text-xs font-black tracking-[0.2em] uppercase text-[var(--theme-primary)] text-center block">
                Our Experts
              </span>
            </div>
            <div className="absolute -top-6 -right-6 hidden sm:flex h-32 w-32 items-center justify-center rounded-full bg-white p-2 shadow-2xl xl:flex z-20">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full border-2 border-dashed border-[var(--theme-primary)]/30 bg-[var(--theme-primary)] text-white">
                <span className="text-2xl font-black leading-none">27</span>
                <span className="text-[10px] uppercase tracking-tighter font-bold">Years of</span>
                <span className="text-[10px] uppercase tracking-tighter font-bold">Excellence</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col text-center xl:text-left pt-6 xl:pt-0">
          <div className="mb-6 xl:mb-8">
            <h2 className="theme-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-4">About Us</h2>
            <p className="theme-card-title mb-4 text-xl md:text-2xl lg:text-3xl text-[var(--theme-primary)] font-semibold italic">
              Pioneers in Advanced Aesthetic Treatments
            </p>
            <p className="theme-card-body leading-relaxed text-base md:text-lg lg:text-xl text-gray-700 max-w-2xl mx-auto xl:mx-0 mb-8">
              The Aesthetic Institute of India is home to a passionate team of professionals dedicated to providing
              advanced aesthetic treatments and training. With a strong focus on personalized care, they specialize in a
              wide range of services, ensuring the highest standards of patient safety and satisfaction. The team
              emphasizes continuous learning and expertise in their respective fields, using cutting-edge technologies
              to deliver the best results. Our goal is to enhance both physical well-being and self-confidence through
              state-of-the-art solutions.
            </p>
            <div className="grid grid-cols-3 gap-4 md:gap-8 mb-6 max-w-2xl mx-auto xl:mx-0">
              <div className="flex flex-col items-center xl:items-start">
                <span className="text-3xl md:text-4xl font-bold text-[var(--theme-primary)] mb-1">27+</span>
                <span className="text-[10px] md:text-xs uppercase tracking-widest font-black text-[var(--theme-brown-soft)]">
                  Years of Excellence
                </span>
              </div>
              <div className="flex flex-col items-center xl:items-start border-x border-[var(--theme-border)] px-4 md:px-8">
                <span className="text-3xl md:text-4xl font-bold text-[var(--theme-primary)] mb-1">10k+</span>
                <span className="text-[10px] md:text-xs uppercase tracking-widest font-black text-[var(--theme-brown-soft)]">
                  Transformations
                </span>
              </div>
              <div className="flex flex-col items-center xl:items-start">
                <span className="text-3xl md:text-4xl font-bold text-[var(--theme-primary)] mb-1">25+</span>
                <span className="text-[10px] md:text-xs uppercase tracking-widest font-black text-[var(--theme-brown-soft)]">
                  Specialists
                </span>
              </div>
            </div>
            <div className="space-y-4 max-w-xl mx-auto xl:mx-0">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/50 border border-white/80 shadow-sm backdrop-blur-xs transition-all hover:shadow-md">
                <div className="p-2 rounded-xl bg-[var(--theme-primary)]/10 text-[var(--theme-primary)]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-[var(--theme-text)] text-sm md:text-base">Advanced Technology</h4>
                  <p className="text-xs md:text-sm text-gray-600">
                    Utilizing FDA approved state-of-the-art equipment for every procedure.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/50 border border-white/80 shadow-sm backdrop-blur-xs transition-all hover:shadow-md">
                <div className="p-2 rounded-xl bg-[var(--theme-primary)]/10 text-[var(--theme-primary)]">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-[var(--theme-text)] text-sm md:text-base">Globally Certified</h4>
                  <p className="text-xs md:text-sm text-gray-600">
                    Our team consists of internationally trained and recognized experts.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center xl:justify-start">
            <a
              href="/about"
              className="group relative inline-flex items-center gap-3 rounded-full bg-[var(--theme-primary)] px-8 py-4 text-white font-bold transition-all duration-300 hover:bg-[var(--theme-primary-dark)] hover:scale-105 shadow-[0_12px_28px_rgba(90,16,35,0.25)]"
            >
              <span>Read More</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
