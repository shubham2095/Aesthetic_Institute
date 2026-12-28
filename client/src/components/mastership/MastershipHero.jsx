import { AUDIENCE } from '@/components/mastership/content.jsx';
import { ArrowRight, Award, CircleCheckBig, Clock, GraduationCap, IndianRupee, Star, Wifi } from 'lucide-react';
import { useEnrollModal } from '@/context/EnrollModal.jsx';
export const MastershipHero = () => {
  const { openEnrollModal } = useEnrollModal();
  const r = {
    badge: 'Flagship Program',
    rating: '4.9/5',
    title: ['Mastership in', 'Facial Aesthetics'],
    description:
      'An elite, comprehensive curriculum designed for medical professionals. Master the art of non-surgical facial rejuvenation, from advanced injectables to structural facial mapping.',
    image: '/home1/mastership-in-facial-aesthetics-2-595x516.webp',
    details: [
      {
        icon: <Clock size={16} />,
        label: 'Duration',
        value: '3 Months',
      },
      {
        icon: <Wifi size={16} />,
        label: 'Mode',
        value: 'Online',
      },
      {
        icon: <IndianRupee size={16} />,
        label: 'Fee',
        value: '₹20,000',
        extra: '+Taxes',
      },
      {
        icon: <Award size={16} />,
        label: 'Cert.',
        value: 'Level 7',
      },
    ],
  };
  return (
    <section className="relative overflow-hidden w-full h-auto lg:h-[78vh]">
      <div className="flex flex-col lg:block w-full h-full bg-white lg:bg-transparent">
        <div
          className="relative w-full h-[45vh] sm:h-[50vh] lg:h-full lg:absolute lg:inset-0 bg-cover bg-center z-0 shrink-0"
          style={{
            backgroundImage: `url(${r.image})`,
          }}
        >
          <div className="absolute inset-0 bg-black/10 lg:bg-black/30" />
          <div className="absolute inset-0 hidden lg:block bg-linear-to-t md:bg-linear-to-r from-[#111111]/88 via-[#111111]/24 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white to-transparent lg:hidden" />
          <div className="cd-hero-bg-one absolute -left-16 top-10 h-64 w-64 rounded-full bg-white/10 blur-3xl hidden lg:block" />
          <div className="cd-hero-bg-two absolute bottom-0 right-10 h-72 w-72 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl hidden lg:block" />
        </div>
        <div className="relative z-10 flex h-full flex-1 flex-col justify-center px-4 py-10 sm:px-12 lg:px-20 max-w-7xl mx-auto bg-white lg:bg-transparent -mt-10 lg:mt-0 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center w-full">
            <div className="space-y-6 md:space-y-8 animate-fade-in-up rounded-[2rem] border border-black/10 lg:border-white/12 bg-black/5 lg:bg-white/6 p-6 md:p-8 backdrop-blur-sm shadow-sm lg:shadow-[0_26px_70px_rgba(0,0,0,0.24)]">
              <div className="space-y-4">
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="inline-block px-3 py-1 rounded-sm bg-[var(--theme-primary)]/10 lg:bg-[var(--theme-primary)]/90 text-[var(--theme-primary)] lg:text-white font-black text-[10px] tracking-widest uppercase border border-[var(--theme-primary)]/20 lg:border-transparent">
                    {r.badge}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex text-[var(--theme-primary)] lg:text-[var(--theme-primary-soft)]">
                      {[...Array(5)].map((item, index) => (
                        <Star key={index} size={14} fill="currentColor" />
                      ))}
                    </div>
                    <span className="text-gray-500 lg:text-white/60 text-xs font-bold uppercase tracking-widest">
                      ({r.rating})
                    </span>
                  </div>
                </div>
                <h1 className="text-2xl md:text-4xl font-black text-gray-900 lg:text-white leading-tight uppercase tracking-tighter">
                  {r.title[0]} <br />
                  <span className="text-[var(--theme-primary)]">{r.title[1]}</span>
                </h1>
              </div>
              <p className="text-gray-700 lg:text-white/80 text-lg md:text-xl leading-relaxed max-w-xl font-medium border-l-4 border-[var(--theme-primary)] pl-6">
                {r.description}
              </p>
              <div className="flex gap-4 pt-4 flex-wrap">
                <button
                  onClick={openEnrollModal}
                  className="bg-[var(--theme-primary)] text-white px-10 py-4.5 rounded-full font-black text-sm tracking-[0.2em] transition-all hover:bg-[var(--theme-primary-dark)] hover:-translate-y-0.5 active:scale-95 shadow-2xl flex items-center justify-center gap-2 group cursor-pointer w-full sm:w-auto"
                >
                  Enroll Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="border border-[var(--theme-primary)] text-[var(--theme-primary)] hover:bg-[var(--theme-primary)] hover:text-white lg:border-[var(--theme-primary-soft)] lg:bg-[var(--theme-primary)]/85 lg:backdrop-blur-md lg:text-white px-10 py-4.5 rounded-full font-black text-sm tracking-[0.2em] transition-all lg:hover:bg-[var(--theme-primary-dark)] lg:hover:border-[var(--theme-primary-dark)] hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto">
                  Syllabus<span className="text-xl">⤓</span>
                </button>
              </div>
            </div>
            <div
              className="space-y-6 md:space-y-8 animate-fade-in-up"
              style={{
                animationDelay: '0.2s',
              }}
            >
              <div className="bg-black/5 lg:bg-white/7 lg:backdrop-blur-md p-6 md:p-8 rounded-[1.75rem] border border-black/10 lg:border-white/10 shadow-sm lg:shadow-[0_24px_60px_rgba(0,0,0,0.2)] relative overflow-hidden group hover:border-black/20 lg:hover:border-white/20 transition-all">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--theme-primary)]/10 lg:bg-[var(--theme-primary)]/20 rounded-full blur-3xl -mr-16 -mt-16 transition-all" />
                <div className="grid grid-cols-2 gap-6 md:gap-8">
                  {r.details.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center gap-2 text-[var(--theme-primary)]">
                        {item.icon}
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 lg:text-white/40">
                          {item.label}
                        </span>
                      </div>
                      <div className="text-gray-900 lg:text-white font-bold text-lg">
                        {item.value}{' '}
                        {item.extra && (
                          <span className="text-[10px] text-gray-500 lg:opacity-50 block md:inline">{item.extra}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-black/5 lg:bg-white/7 lg:backdrop-blur-md p-6 md:p-8 rounded-[1.75rem] border border-black/10 lg:border-white/10 relative overflow-hidden shadow-sm lg:shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
                <h3 className="text-gray-500 lg:text-white/60 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-2 mb-4 border-b border-black/10 lg:border-white/10 pb-3">
                  <GraduationCap size={16} className="text-[var(--theme-primary)]" />
                  {' Eligibility Criteria'}
                </h3>
                <ul className="space-y-3">
                  {AUDIENCE.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-3 text-gray-800 lg:text-white/90 text-sm font-medium"
                    >
                      <CircleCheckBig size={16} className="text-[var(--theme-primary)] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center gap-4 opacity-100">
                <div className="flex items-center gap-3 bg-[var(--theme-primary)]/10 lg:backdrop-blur-sm px-4 py-2 rounded-lg border border-[var(--theme-primary)]/20">
                  <Award className="w-5 h-5 text-[var(--theme-primary)]" />
                  <div>
                    <p className="text-gray-900 lg:text-white font-black text-[10px] uppercase tracking-wider leading-none">
                      UK Board
                    </p>
                    <p className="text-[var(--theme-primary)] text-[8px] font-bold uppercase tracking-widest">
                      Accredited
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-black/5 lg:bg-white/5 lg:backdrop-blur-sm px-4 py-2 rounded-lg border border-black/10 lg:border-white/10">
                  <Star className="w-5 h-5 text-[var(--theme-primary)] fill-current" />
                  <p className="text-gray-900 lg:text-white font-black text-[10px] uppercase tracking-wider leading-none">
                    100% Hands-on
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes cdHeroBgOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -18px, 0) scale(1.08); }
        }
        @keyframes cdHeroBgTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-14px, 16px, 0) scale(1.06); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .cd-hero-bg-one { animation: cdHeroBgOne 12s ease-in-out infinite; }
        .cd-hero-bg-two { animation: cdHeroBgTwo 14s ease-in-out infinite; }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }
        .animate-spin-slow {
          animation: spinSlow 20s linear infinite;
        }
      `,
        }}
      />
    </section>
  );
};
