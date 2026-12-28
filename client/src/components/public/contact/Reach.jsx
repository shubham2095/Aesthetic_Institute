import { Building2, Globe, MapPin, Navigation as NavigationIcon, Share2, Smartphone } from 'lucide-react';
import { Facebook, Instagram, Youtube } from '@/components/public/icons/brand';
import { siteText, withExtras } from '@/context/content.js';
export const Reach = () => {
  const e = withExtras(siteText('contact/Reach', 'e'), [{ icon: <Instagram size={20} /> }, { icon: <Facebook size={20} /> }, { icon: <Youtube size={20} /> }, { icon: <Globe size={20} /> }]);
  const r = siteText('contact/Reach', 'r');
  return (
    <section className="py-16 bg-(--theme-bg) relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-serif italic text-(--theme-primary)/5 pointer-events-none select-none hidden md:block z-0">{siteText('contact/Reach', 'connectivity')}</div>
      <div className="max-w-8xl mx-auto px-10 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
          <div className="flex items-center justify-center gap-3 text-(--theme-primary)">
            <Share2 size={16} />
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase">{siteText('contact/Reach', 'global_local_reach')}</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-extralight text-(--theme-text) leading-tight">
            {siteText('contact/Reach', 'expanding_excellence_across')}{' '}
            <br />
            <span className="font-serif italic text-(--theme-primary-soft)">{siteText('contact/Reach', 'digital_clinical_platforms')}</span>
          </h2>
          <p className="text-(--theme-brown-soft) text-lg md:text-xl font-light leading-relaxed italic mt-4 max-w-3xl mx-auto">{siteText('contact/Reach', 'the_aesthetic_institute_of_india')}</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="space-y-10">
            <div className="flex flex-col border-b border-(--theme-border) pb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-(--theme-surface) text-(--theme-primary) flex items-center justify-center shadow-sm">
                  <Smartphone size={24} />
                </div>
                <h3 className="text-3xl font-serif text-(--theme-text)">{siteText('contact/Reach', 'online_presence')}</h3>
              </div>
              <p className="text-(--theme-brown-soft) text-base leading-relaxed">{siteText('contact/Reach', 'we_actively_connect_educate_and')}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {e.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-8 bg-white/50 backdrop-blur-sm border border-(--theme-border) rounded-3xl shadow-sm hover:shadow-[0_40px_80px_-15px_rgba(90,16,35,0.1)] hover:border-(--theme-primary) transition-all duration-500 flex flex-col"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-full bg-(--theme-surface) text-(--theme-primary) flex items-center justify-center group-hover:bg-(--theme-primary) group-hover:text-white transition-all duration-500 shadow-sm">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-[10px] font-black tracking-widest uppercase text-(--theme-brown-soft)/40 mb-1">
                        {item.name}
                      </h4>
                      <p className="text-sm font-serif italic text-(--theme-text) group-hover:text-(--theme-primary) transition-colors break-words">
                        {item.handle}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
            <div className="bg-(--theme-surface)/50 p-8 rounded-3xl border-l-4 border-(--theme-primary) backdrop-blur-sm">
              <p className="text-(--theme-brown-soft) text-sm leading-relaxed italic">{siteText('contact/Reach', 'our_digital_ecosystem_serves_as')}</p>
            </div>
          </div>
          <div className="space-y-10">
            <div className="flex flex-col border-b border-(--theme-border) pb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-(--theme-surface) text-(--theme-primary) flex items-center justify-center shadow-sm">
                  <NavigationIcon size={24} />
                </div>
                <h3 className="text-3xl font-serif text-(--theme-text)">{siteText('contact/Reach', 'offline_presence')}</h3>
              </div>
              <p className="text-(--theme-brown-soft) text-base leading-relaxed">{siteText('contact/Reach', 'our_institute_is_headquartered_in')}</p>
            </div>
            <div className="bg-(--theme-primary) p-10 text-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(90,16,35,0.4)] relative overflow-hidden group">
              <div className="absolute inset-0 bg-linear-to-br from-(--theme-primary) to-(--theme-primary-dark)" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 size={24} className="text-(--theme-surface)" />
                  <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase text-(--theme-surface)/80">{siteText('contact/Reach', 'head_office_location')}</h4>
                </div>
                <p className="text-2xl font-serif italic text-white leading-relaxed">
                  {siteText('contact/Reach', 'ae_192_shalimar_bagh')}{' '}
                  <br />
                  {' '}{siteText('contact/Reach', 'delhi_110088')}
                </p>
              </div>
              <div className="absolute -bottom-6 -right-6 text-white/10 pointer-events-none z-10">
                <MapPin size={160} />
              </div>
            </div>
            <div className="space-y-8">
              <p className="text-(--theme-brown-soft) text-sm leading-relaxed">{siteText('contact/Reach', 'in_addition_to_our_base')}</p>
              <div className="flex flex-wrap gap-3">
                {r.map((item, index) => (
                  <div
                    key={index}
                    className="px-6 py-3 rounded-full bg-white border border-(--theme-border) text-(--theme-primary) text-[10px] font-bold tracking-widest uppercase hover:bg-(--theme-surface) hover:border-(--theme-primary) transition-all cursor-default shadow-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-(--theme-surface)/50 p-8 rounded-3xl border-l-4 border-(--theme-primary) backdrop-blur-sm">
              <p className="text-(--theme-brown-soft) text-sm leading-relaxed italic">{siteText('contact/Reach', 'through_this_growing_presence_we')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
