import { Building2, Globe, MapPin, Navigation as NavigationIcon, Share2, Smartphone } from 'lucide-react';
import { Facebook, Instagram, Youtube } from '@/components/icons/brand';
export const Reach = () => {
  const e = [
    {
      name: 'Instagram',
      handle: 'Aesthetic Institute_Mridu',
      icon: <Instagram size={20} />,
      url: 'https://www.instagram.com/aestheticinstitute_mridu/?hl=en',
    },
    {
      name: 'Facebook',
      handle: 'Aesthetic Institute of India',
      icon: <Facebook size={20} />,
      url: 'https://www.facebook.com/aestheticinstituteofindia',
    },
    {
      name: 'YouTube',
      handle: 'Dr Mridu Miglani',
      icon: <Youtube size={20} />,
      url: 'https://www.youtube.com/@dr.mridumiglani7593',
    },
    {
      name: 'Official Website',
      handle: 'www.aestheticinstituteindia.com',
      icon: <Globe size={20} />,
      url: 'http://www.aestheticinstituteindia.com',
    },
  ];
  const r = ['Chandigarh', 'Jaipur', 'Agra', 'Bengaluru', 'Mumbai', 'Kerala'];
  return (
    <section className="py-16 bg-(--theme-bg) relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-serif italic text-(--theme-primary)/5 pointer-events-none select-none hidden md:block z-0">
        Connectivity
      </div>
      <div className="max-w-8xl mx-auto px-10 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
          <div className="flex items-center justify-center gap-3 text-(--theme-primary)">
            <Share2 size={16} />
            <span className="text-[10px] font-bold tracking-[0.5em] uppercase">{'Global & Local Reach'}</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-extralight text-(--theme-text) leading-tight">
            {'Expanding Excellence Across '}
            <br />
            <span className="font-serif italic text-(--theme-primary-soft)">{'Digital & Clinical Platforms'}</span>
          </h2>
          <p className="text-(--theme-brown-soft) text-lg md:text-xl font-light leading-relaxed italic mt-4 max-w-3xl mx-auto">
            The Aesthetic Institute of India has established a strong and evolving presence across both digital and
            physical platforms, ensuring accessibility, visibility, and continuous engagement with aspiring aesthetic
            professionals across India.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="space-y-10">
            <div className="flex flex-col border-b border-(--theme-border) pb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-(--theme-surface) text-(--theme-primary) flex items-center justify-center shadow-sm">
                  <Smartphone size={24} />
                </div>
                <h3 className="text-3xl font-serif text-(--theme-text)">Online Presence</h3>
              </div>
              <p className="text-(--theme-brown-soft) text-base leading-relaxed">
                We actively connect, educate, and inspire our community through our digital platforms, sharing clinical
                insights, training highlights, student transformations, and the latest advancements in aesthetic
                medicine
              </p>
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
              <p className="text-(--theme-brown-soft) text-sm leading-relaxed italic">
                Our digital ecosystem serves as a dynamic space for learning, innovation, and staying updated with
                cutting-edge developments in aesthetic practice.
              </p>
            </div>
          </div>
          <div className="space-y-10">
            <div className="flex flex-col border-b border-(--theme-border) pb-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-(--theme-surface) text-(--theme-primary) flex items-center justify-center shadow-sm">
                  <NavigationIcon size={24} />
                </div>
                <h3 className="text-3xl font-serif text-(--theme-text)">Offline Presence</h3>
              </div>
              <p className="text-(--theme-brown-soft) text-base leading-relaxed">
                Our institute is headquartered in Delhi, offering a robust clinical and academic environment for
                hands-on training and advanced aesthetic education.
              </p>
            </div>
            <div className="bg-(--theme-primary) p-10 text-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(90,16,35,0.4)] relative overflow-hidden group">
              <div className="absolute inset-0 bg-linear-to-br from-(--theme-primary) to-(--theme-primary-dark)" />
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 size={24} className="text-(--theme-surface)" />
                  <h4 className="text-[10px] font-bold tracking-[0.3em] uppercase text-(--theme-surface)/80">
                    Head Office Location
                  </h4>
                </div>
                <p className="text-2xl font-serif italic text-white leading-relaxed">
                  {'AE-192, Shalimar Bagh, '}
                  <br />
                  {' Delhi – 110088'}
                </p>
              </div>
              <div className="absolute -bottom-6 -right-6 text-white/10 pointer-events-none z-10">
                <MapPin size={160} />
              </div>
            </div>
            <div className="space-y-8">
              <p className="text-(--theme-brown-soft) text-sm leading-relaxed">
                In addition to our base center, we conduct offline training programs and workshops across multiple
                locations in India, expanding our reach and making high-quality aesthetic education accessible
                nationwide:
              </p>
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
              <p className="text-(--theme-brown-soft) text-sm leading-relaxed italic">
                Through this growing presence, we continue to build a strong network of skilled professionals, bringing
                world-class aesthetic education closer to learners across the country.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
