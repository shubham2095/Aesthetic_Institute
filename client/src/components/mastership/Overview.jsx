import { Calendar, Clock, GraduationCap, Hash, Sparkles } from 'lucide-react';
import { cloneElement } from 'react';
export const Overview = () => {
  const e = [
    {
      icon: <Calendar className="w-8 h-8" />,
      label: 'Course Duration',
      value: '7 Days',
      sub: 'Intensive Practical',
      color: 'from-[var(--theme-surface)] to-white',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      label: 'Total Learning',
      value: '49 Hours',
      sub: 'Theory + Hands-on',
      color: 'from-[var(--theme-surface)] to-white',
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      label: 'Minimum Entry',
      value: 'Medical Prof.',
      sub: 'Doctors & Dentists',
      color: 'from-[var(--theme-surface)] to-white',
    },
    {
      icon: <Hash className="w-8 h-8" />,
      label: 'Course Code',
      value: '023242',
      sub: 'Registered Program',
      color: 'from-[var(--theme-surface)] to-white',
    },
  ];
  return (
    <section className="py-18 bg-[var(--theme-surface-soft)] relative overflow-hidden">
      <style>{`
        @keyframes introBgOne {
          0%, 100% { transform: translate3d(50%, -50%, 0) scale(1); }
          50% { transform: translate3d(44%, -56%, 0) scale(1.08); }
        }
        @keyframes introBgTwo {
          0%, 100% { transform: translate3d(-50%, 50%, 0) scale(1); }
          50% { transform: translate3d(-56%, 42%, 0) scale(1.06); }
        }
        .intro-bg-one { animation: introBgOne 12s ease-in-out infinite; }
        .intro-bg-two { animation: introBgTwo 14s ease-in-out infinite; }
      `}</style>
      <div className="intro-bg-one absolute top-0 right-0 w-125 h-125 bg-[var(--theme-primary)]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="intro-bg-two absolute bottom-0 left-0 w-125 h-125 bg-[var(--theme-primary-soft)]/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="max-w-8xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--theme-surface)] border border-[var(--theme-border)] text-[var(--theme-primary)] shadow-sm">
            <Sparkles size={16} className="text-[var(--theme-primary)] animate-pulse" />
            <span className="text-xs font-bold tracking-[0.2em] uppercase">Academic Insight</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-[var(--theme-text)] tracking-tight">
            {'Program '}
            <span className="font-serif italic text-[var(--theme-primary)]">Overview</span>
          </h2>
          <div className="h-1.5 w-24 bg-linear-to-r from-[var(--theme-primary-soft)] to-[var(--theme-primary)] rounded-full" />
          <p className="text-[var(--theme-brown-soft)] text-lg md:text-xl leading-relaxed pt-2 font-light max-w-3xl text-center">
            The Master in Facial Aesthetics course is meticulously designed to provide in-depth knowledge and hands-on
            training. Blending theoretical precision with clinical application, this program is the definitive path for
            professionals looking to redefine their expertise.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {e.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white/92 backdrop-blur-sm border border-[var(--theme-border)] rounded-[2rem] p-8 hover:-translate-y-2 transition-all duration-500 shadow-xl shadow-[rgba(25,7,13,0.06)] hover:shadow-2xl hover:shadow-[rgba(90,16,35,0.12)] overflow-hidden"
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
              />
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-[var(--theme-surface)] text-[var(--theme-primary)] flex items-center justify-center group-hover:scale-110 group-hover:bg-white group-hover:shadow-md transition-all duration-500 transform group-hover:-rotate-6">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[var(--theme-brown-soft)]/70 uppercase tracking-widest mb-1 group-hover:text-[var(--theme-primary)] transition-colors duration-500">
                      {item.label}
                    </h4>
                    <p className="text-2xl lg:text-3xl font-serif text-[var(--theme-text)] mb-2 group-hover:text-[var(--theme-primary-dark)] transition-colors duration-500">
                      {item.value}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-[var(--theme-border)] group-hover:bg-[var(--theme-primary-soft)] transition-colors duration-500" />
                  <p className="text-sm text-[var(--theme-brown-soft)] font-medium group-hover:text-[var(--theme-primary)] transition-colors duration-500">
                    {item.sub}
                  </p>
                </div>
              </div>
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 transition-opacity duration-700 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 text-[var(--theme-primary)]">
                {cloneElement(item.icon, {
                  className: 'w-32 h-32',
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center justify-center space-y-4">
          <div className="w-px h-12 bg-linear-to-b from-[var(--theme-primary-soft)] to-transparent mb-2" />
          <p className="text-[var(--theme-brown-soft)] text-xs md:text-sm tracking-[0.2em] uppercase font-semibold bg-white px-8 py-3 rounded-full shadow-sm border border-[var(--theme-border)] inline-block text-center">
            Limited Batch Sizes for Personalized Clinical Mentorship
          </p>
        </div>
      </div>
    </section>
  );
};
