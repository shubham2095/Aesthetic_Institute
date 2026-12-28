import { Award, Earth, Star, Stethoscope, Trophy } from 'lucide-react';
import { siteText } from '@/context/content.js';
export const Benchmarks = () => (
  <section className="py-16 bg-(--theme-bg) relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-(--theme-surface) -z-10 hidden lg:block rounded-bl-[150px]" />
    <div className="absolute -top-24 -left-24 w-96 h-96 bg-(--theme-primary)/5 rounded-full blur-[100px] z-0" />
    <div className="absolute top-20 left-10 text-[10rem] md:text-[14rem] font-serif italic text-(--theme-primary)/5 pointer-events-none select-none z-0">{siteText('about/Benchmarks', 'excellence')}</div>
    <div className="max-w-8xl mx-auto px-6 relative z-10">
      <div className="mb-24 space-y-8 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-3 text-(--theme-primary)">
          <Trophy size={20} />
          <span className="text-[18px] font-black tracking-[0.4em] uppercase">{siteText('about/Benchmarks', 'industry_benchmarks')}</span>
        </div>
        <h2 className="text-5xl md:text-6xl font-extralight text-(--theme-text) leading-tight">
          {siteText('about/Benchmarks', 'a_leading_name_in')}{' '}
          <br />
          <span className="font-serif italic text-(--theme-primary-soft)">{siteText('about/Benchmarks', 'clinical_cosmetology')}</span>
        </h2>
        <div className="relative pt-8">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 w-20 h-1 bg-(--theme-primary)" />
          <p className="text-(--theme-brown-soft) text-lg md:text-xl leading-relaxed">{siteText('about/Benchmarks', 'the_aesthetic_institute_of_india')}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-stretch">
        <div className="group bg-(--theme-surface)/50 backdrop-blur-sm p-10 md:p-14 rounded-3xl border border-(--theme-border) shadow-sm hover:shadow-[0_40px_80px_-15px_rgba(90,16,35,0.1)] transition-all duration-500 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-white px-6 py-3 rounded-bl-3xl border-b border-l border-(--theme-border) shadow-sm flex items-center gap-2 text-(--theme-primary)">
            <Earth size={16} />
            <span className="text-[10px] font-black tracking-widest uppercase text-xs">{siteText('about/Benchmarks', '20_cities_globally')}</span>
          </div>
          <div className="flex items-center gap-5 mb-6 mt-2">
            <div className="w-14 h-14 shrink-0 rounded-full bg-white text-(--theme-primary) flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500">
              <Star
                size={24}
                fill="currentColor"
                className="text-(--theme-primary)/20 group-hover:text-(--theme-primary) transition-colors"
              />
            </div>
            <h3 className="text-2xl lg:text-3xl font-serif text-(--theme-text) leading-tight">{siteText('about/Benchmarks', 'empowering_professionals')}</h3>
          </div>
          <p className="text-(--theme-brown-soft) text-base md:text-lg leading-relaxed grow font-light">{siteText('about/Benchmarks', 'aesthetic_institute_of_india_is')}</p>
        </div>
        <div className="group bg-white p-10 md:p-14 rounded-3xl border border-(--theme-border) shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] hover:border-(--theme-primary) hover:shadow-[0_40px_80px_-15px_rgba(90,16,35,0.1)] transition-all duration-500 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-(--theme-surface) px-6 py-3 rounded-bl-3xl border-b border-l border-(--theme-border) shadow-sm flex items-center gap-2 text-(--theme-primary)">
            <Stethoscope size={16} />
            <span className="text-[10px] font-black tracking-widest uppercase text-xs">{siteText('about/Benchmarks', 'live_patient_training')}</span>
          </div>
          <div className="flex items-center gap-5 mb-6 mt-2">
            <div className="w-14 h-14 shrink-0 rounded-full bg-(--theme-surface) text-(--theme-primary) flex items-center justify-center shadow-inner group-hover:bg-(--theme-primary) group-hover:text-white transition-all duration-500">
              <Award size={24} />
            </div>
            <h3 className="text-2xl lg:text-3xl font-serif text-(--theme-text) leading-tight">{siteText('about/Benchmarks', 'led_by_industry_leaders')}</h3>
          </div>
          <p className="text-(--theme-brown-soft) text-base md:text-lg leading-relaxed grow font-light">{siteText('about/Benchmarks', 'our_courses_are_led_by')}</p>
        </div>
      </div>
    </div>
  </section>
);
