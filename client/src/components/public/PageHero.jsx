import { HIGHLIGHTS } from '@/components/public/mastership/content.jsx';
import { ShieldCheck, Sparkles } from 'lucide-react';
import { siteText } from '@/context/content.js';
export const PageHero = ({ eyebrow, title, accent, description, highlights }) => {
  const d = highlights || HIGHLIGHTS;
  return (
    <section className="relative overflow-hidden min-h-[85vh] bg-(--theme-bg) flex items-center">
      <style>{`
        @keyframes drift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(20px, -25px, 0) scale(1.1); }
        }
        @keyframes reveal {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-drift { animation: drift 15s ease-in-out infinite; }
        .animate-reveal { opacity: 0; animation: reveal 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; }
      `}</style>
      <div className="absolute inset-0 pointer-events-none">
        <div className="animate-drift absolute top-[-10%] left-[-5%] h-125 w-125 rounded-full bg-(--theme-primary)/5 blur-[120px]" />
        <div
          className="animate-drift absolute bottom-[-10%] right-[-5%] h-150 w-150 rounded-full bg-(--theme-primary-soft)/8 blur-[130px]"
          style={{
            animationDelay: '-5s',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(122,27,52,0.05),transparent_50%),radial-gradient(circle_at_70%_70%,rgba(90,16,35,0.05),transparent_50%)]" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:py-10 w-full">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div
            className="animate-reveal space-y-10"
            style={{
              animationDelay: '0.1s',
            }}
          >
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-(--theme-border) bg-white/50 backdrop-blur-md px-4 py-2 text-[10px] font-black uppercase tracking-[0.4em] text-(--theme-primary) shadow-sm">
                <Sparkles size={14} />
                <span>{eyebrow}</span>
              </div>
            </div>
            <div className="space-y-6 text-center lg:text-left">
              <h1 className="text-4xl font-black uppercase tracking-tight text-(--theme-text) md:text-7xl leading-[0.95]">
                {title} <br />
                <span className="font-serif italic normal-case text-(--theme-primary-soft) drop-shadow-sm">
                  {accent}
                </span>
              </h1>
              <p className="max-w-xl mx-auto lg:mx-0 text-lg md:text-xl leading-relaxed text-(--theme-brown-soft) font-light">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-5">
              <button className="bg-(--theme-primary) text-white rounded-full px-10 py-5 text-xs font-black uppercase tracking-[0.25em] shadow-[0_20px_40px_-10px_rgba(90,16,35,0.3)] transition-all hover:-translate-y-1 hover:shadow-[0_25px_50px_-12px_rgba(90,16,35,0.4)] active:scale-95">{siteText('shared/PageHero', 'explore_more')}</button>
              <a
                href={siteText('shared/PageHero', 'href_919625243100')}
                className="border border-(--theme-border) bg-white hover:bg-(--theme-surface) text-(--theme-text) rounded-full px-10 py-5 text-xs font-black uppercase tracking-[0.25em] transition-all hover:-translate-y-1 shadow-sm flex items-center justify-center"
              >{siteText('shared/PageHero', 'talk_to_advisor')}</a>
            </div>
            <div className="rounded-2xl border border-(--theme-border) bg-white/40 p-5 backdrop-blur-sm max-w-sm mx-auto lg:mx-0 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-2">
                <ShieldCheck size={14} className="text-(--theme-primary)" />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-(--theme-primary)">
                  {siteText('shared/PageHero', 'trust_excellence')}
                </p>
              </div>
              <p className="text-xs text-(--theme-brown-soft) leading-relaxed">{siteText('shared/PageHero', 'redefining_aesthetic_education_with_a')}</p>
            </div>
          </div>
          <div
            className="animate-reveal grid gap-6 sm:grid-cols-2"
            style={{
              animationDelay: '0.3s',
            }}
          >
            {d.map((item, index) => (
              <div
                key={index}
                className="group rounded-3xl border border-(--theme-border) bg-white p-7 shadow-[0_15px_35px_rgba(25,7,13,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-(--theme-primary-soft)/30 hover:shadow-[0_25px_50px_rgba(90,16,35,0.12)]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--theme-primary) text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  {item.icon}
                </div>
                <p className="text-sm font-bold uppercase tracking-[0.15em] text-(--theme-text) leading-tight">
                  {item.label}
                </p>
              </div>
            ))}
            <div className="sm:col-span-2 group rounded-[2.5rem] border border-(--theme-primary)/10 bg-linear-to-br from-(--theme-text) to-[#1a0a0e] p-10 text-white shadow-[0_30px_60px_-15px_rgba(25,7,13,0.3)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-(--theme-primary)/10 rounded-full blur-[80px] pointer-events-none" />
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-6">{siteText('shared/PageHero', 'aesthetic_institute_of_india')}</p>
              <h2 className="text-3xl md:text-4xl font-extralight leading-tight">
                {siteText('shared/PageHero', 'global_standards_in')}{' '}
                <span className="font-serif italic text-[#e6b3c3]">{siteText('shared/PageHero', 'professional_training')}</span>
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
