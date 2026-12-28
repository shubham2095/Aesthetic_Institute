import { ArrowRight, Award, ShieldCheck, Users } from 'lucide-react';
import { whatsappLink } from '@/components/public/mastership/content.jsx';
import { siteText, withExtras } from '@/context/content.js';
export const ContactDetails = () => {
  const e = withExtras(siteText('contact/ContactDetails', 'e'), [{ icon: <ShieldCheck size={20} /> }, { icon: <Users size={20} /> }, { icon: <Award size={20} /> }]);
  return (
    <div className="bg-(--theme-bg) overflow-x-hidden w-full">
      <section className="relative overflow-hidden w-full h-auto lg:h-[85vh]">
        <style>{`
          @keyframes bgDriftOne {
            0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
            50% { transform: translate3d(18px, -22px, 0) scale(1.08); }
          }
          @keyframes bgDriftTwo {
            0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
            50% { transform: translate3d(-22px, 18px, 0) scale(1.06); }
          }
          @keyframes heroReveal {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .bg-drift-one {
            animation: bgDriftOne 11s ease-in-out infinite;
          }
          .bg-drift-two {
            animation: bgDriftTwo 13s ease-in-out infinite;
          }
          .hero-reveal {
            opacity: 0;
            animation: heroReveal 0.9s ease forwards;
          }
        `}</style>
        <div className="flex flex-col lg:block w-full h-full bg-white lg:bg-transparent">
          <div
            className="relative w-full h-[45vh] sm:h-[50vh] lg:h-full lg:absolute lg:inset-0 bg-cover shrink-0"
            style={{
              backgroundImage: `url('${siteText('contact/ContactDetails', 'background_image')}')`,
              backgroundPosition: 'center 28%',
            }}
          >
            <div className="absolute inset-0 bg-black/10 lg:bg-black/60" />
            <div className="absolute inset-0 hidden lg:block bg-linear-to-r from-[#111111]/90 via-[#111111]/50 to-transparent" />
            <div className="absolute inset-0 hidden lg:block bg-linear-to-t from-black/60 via-transparent to-black/10" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white to-transparent lg:hidden" />
            <div className="bg-drift-one pointer-events-none absolute -top-14 left-1/4 h-96 w-96 rounded-full bg-white/10 blur-3xl hidden lg:block" />
            <div className="bg-drift-two pointer-events-none absolute -bottom-24 right-0 h-120 w-120 rounded-full bg-(--theme-primary-soft)/15 blur-3xl hidden lg:block" />
          </div>
          <div className="relative z-10 flex h-full flex-1 flex-col justify-center px-5 py-10 sm:px-12 lg:px-20 max-w-8xl mx-auto bg-white lg:bg-transparent -mt-10 lg:mt-0 w-full">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:pt-10 w-full">
              <div
                className="hero-reveal space-y-6 md:space-y-8 text-center lg:text-left"
                style={{
                  animationDelay: '0.1s',
                }}
              >
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <span className="hidden lg:block w-8 md:w-12 h-px bg-(--theme-primary-soft)" />
                  <span className="inline-flex items-center rounded-full border border-(--theme-primary)/20 bg-(--theme-primary)/10 text-(--theme-primary) lg:border-white/20 lg:bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.28em] lg:text-white backdrop-blur-md">{siteText('contact/ContactDetails', 'contact')}</span>
                </div>
                <h1 className="text-4xl md:text-6xl text-gray-900 lg:text-white leading-[1.05] drop-shadow-lg tracking-tight uppercase">
                  {siteText('contact/ContactDetails', 'connect_with')}{' '}
                  <br />
                  <span className="font-serif italic text-(--theme-primary) lg:text-(--theme-primary-soft) drop-shadow-xl normal-case font-light">{siteText('contact/ContactDetails', 'confidence')}</span>
                </h1>
                <p className="max-w-xl mx-auto lg:mx-0 text-md md:text-lg leading-relaxed text-gray-700 lg:text-white/80 drop-shadow-md font-medium lg:font-normal">{siteText('contact/ContactDetails', 'speak_with_our_academic_team')}</p>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
                  <a
                    href={whatsappLink("Hi! I'd like to get in touch. Could you share more details?")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-(--theme-primary) text-white px-8 md:px-10 py-3.5 rounded-full font-black text-xs md:text-sm tracking-[0.22em] transition-all hover:bg-(--theme-primary-dark) hover:-translate-y-0.5 active:scale-95 shadow-2xl flex items-center justify-center gap-2 group w-full sm:w-auto"
                  >{siteText('contact/ContactDetails', 'explore_more')}<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href={siteText('contact/ContactDetails', 'href_919625243100')}
                    className="border border-(--theme-primary) text-(--theme-primary) hover:bg-(--theme-primary) hover:text-white lg:border-white/30 lg:bg-white/10 lg:backdrop-blur-md lg:text-white px-8 md:px-10 py-3.5 rounded-full font-black text-xs md:text-sm tracking-[0.22em] transition-all lg:hover:bg-white lg:hover:text-(--theme-primary) w-full sm:w-auto flex items-center justify-center"
                  >{siteText('contact/ContactDetails', 'talk_to_advisor')}</a>
                </div>
              </div>
              <div
                className="hero-reveal grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
                style={{
                  animationDelay: '0.2s',
                }}
              >
                {e.map((item, index) => (
                  <div
                    key={index}
                    className="group rounded-[22px] border backdrop-blur-2xl border-black/10 lg:border-white/15 bg-black/5 lg:bg-white/15 px-5 py-5 shadow-sm lg:shadow-[0_20px_40px_rgba(0,0,0,0.15)] transition-all hover:bg-black/10 lg:hover:bg-white/10 lg:hover:border-(--theme-primary-soft)/50 hover:-translate-y-1"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-(--theme-primary)/10 lg:bg-white/15 ring-1 ring-(--theme-primary)/20 lg:ring-white/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-(--theme-primary) text-(--theme-primary) lg:text-white group-hover:text-white">
                        {item.icon}
                      </div>
                      <div className="text-left">
                        <span className="text-[14px] font-bold uppercase tracking-[0.15em] leading-[1.35] text-gray-900 lg:text-white/90">
                          {item.label}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2 group rounded-[22px] border border-(--theme-primary)/30 bg-(--theme-primary)/10 px-6 py-6 backdrop-blur-lg shadow-md lg:shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-all hover:bg-(--theme-primary)/20 hover:border-(--theme-primary)/60">
                  <p className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-600 lg:text-white/60">{siteText('contact/ContactDetails', 'here_to_help')}</p>
                  <h2 className="mt-3 text-lg md:text-xl font-medium lg:font-light leading-snug text-gray-900 lg:text-white/90">{siteText('contact/ContactDetails', 'our_admissions_team_typically_responds')}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
