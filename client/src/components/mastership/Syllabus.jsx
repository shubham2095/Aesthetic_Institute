import { Activity, ArrowRight, Layers, Microscope, Sparkles, Syringe } from 'lucide-react';
import { useEnrollModal } from '@/context/EnrollModal.jsx';
export const Syllabus = () => {
  const { openEnrollModal } = useEnrollModal();
  const r = [
    {
      category: 'Phase 01: Foundations & Botox',
      icon: <Syringe className="w-5 h-5" />,
      topics: [
        'Facial Anatomy & Skin Layers for Injectables',
        'Botox for Crow’s Feet, Forehead, Bunny Lines & Frown Lines',
        'Botox: Facial Debulking, Nefertiti Lift, Open Pores & Hyperhidrosis',
        'Hands-On Botox Training',
      ],
    },
    {
      category: 'Phase 02: Regenerative & Removal',
      icon: <Layers className="w-5 h-5" />,
      topics: [
        'PRP: Platelet Biology & Growth Factors',
        'PRP Processing, Activation & Devices',
        'PRP for Skin, Hair & Dentistry',
        'Moles & Skin Tags Removal Training',
      ],
    },
    {
      category: 'Phase 03: Threads & Lifting',
      icon: <Activity className="w-5 h-5" />,
      topics: [
        'Threads: Types, Indications & Contraindications',
        'Mono & Cog Threads: Mechanism & Procedure',
        'Hands-On Threads Training',
        'Hands-On PRP for Face & Hair',
      ],
    },
    {
      category: 'Phase 04: Dermal Fillers & Finishing',
      icon: <Microscope className="w-5 h-5" />,
      topics: [
        'Dermal Fillers: Safe Injection Techniques',
        'Fillers for Forehead, Cheeks & Nasolabial Folds',
        'Hands-On Fillers & Peels Training',
      ],
    },
  ];
  return (
    <section className="py-16 bg-[var(--theme-surface)] relative overflow-hidden">
      <style>{`
        @keyframes curriBgOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -12px, 0) scale(1.06); }
        }
        @keyframes curriBgTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-16px, 14px, 0) scale(1.05); }
        }
        .curri-bg-one { animation: curriBgOne 12s ease-in-out infinite; }
        .curri-bg-two { animation: curriBgTwo 14s ease-in-out infinite; }
      `}</style>
      <div className="curri-bg-one absolute -bottom-20 -left-20 w-96 h-96 bg-white/50 rounded-full blur-3xl opacity-60" />
      <div className="curri-bg-two absolute top-0 right-0 w-96 h-96 bg-[var(--theme-primary)]/8 rounded-full blur-3xl opacity-70" />
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <span className="theme-section-note mb-4 block">Comprehensive Syllabus</span>
            <h2 className="theme-heading text-3xl md:text-5xl">
              {'Curriculum '}
              <br />
              <span className="theme-heading-accent">Highlights</span>
            </h2>
          </div>
          <p className="theme-subtext md:max-w-md">
            "A meticulously structured 8-day journey covering advanced topics in aesthetic medicine."
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {r.map((item, index) => (
            <div
              key={index}
              className="bg-white/92 backdrop-blur-sm p-8 rounded-[1.75rem] border border-[var(--theme-border)] shadow-[0_18px_45px_rgba(25,7,13,0.06)] hover:shadow-[0_24px_55px_rgba(90,16,35,0.12)] transition-all duration-500 group"
            >
              <div className="flex items-center gap-4 mb-8 border-b border-[var(--theme-border)]/40 pb-4">
                <div className="w-12 h-12 rounded-full bg-[var(--theme-surface)] text-[var(--theme-primary)] flex items-center justify-center group-hover:bg-[var(--theme-primary)] group-hover:text-white transition-colors duration-500">
                  {item.icon}
                </div>
                <h3 className="text-xl font-serif text-[var(--theme-text)]">{item.category}</h3>
              </div>
              <ul className="space-y-4">
                {item.topics.map((item2, index2) => (
                  <li key={index2} className="flex items-start gap-3 group/item">
                    <div className="mt-1.5 shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-[var(--theme-primary-soft)] group-hover/item:text-[var(--theme-primary)] transition-colors" />
                    </div>
                    <span className="text-[var(--theme-brown-soft)] text-sm leading-relaxed group-hover/item:text-[var(--theme-primary)] transition-colors">
                      {item2}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col items-center">
          <div className="h-px w-24 bg-[var(--theme-primary-soft)]/40 mb-8" />
          <button
            onClick={openEnrollModal}
            className="group relative bg-[var(--theme-primary)] text-[var(--theme-surface-soft)] px-12 py-5 rounded-full text-sm font-black tracking-[0.2em] uppercase overflow-hidden shadow-2xl transition-transform hover:bg-[var(--theme-primary-dark)] active:scale-95 inline-block"
          >
            <span className="relative z-10 flex items-center gap-4">
              Enroll Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </button>
          <p className="mt-6 text-[var(--theme-brown-soft)]/70 text-[10px] font-bold tracking-[0.2em] uppercase">
            Limited slots available for practical sessions
          </p>
        </div>
      </div>
    </section>
  );
};
