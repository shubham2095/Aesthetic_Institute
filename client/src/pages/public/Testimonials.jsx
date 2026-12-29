import { API_URL, ASSET_URL } from '@/config';
import { Award, BadgeCheck, Quote, Star, ThumbsUp } from 'lucide-react';
import { CredentialsSection } from '@/components/public/CredentialsSection.jsx';
import { PageHero } from '@/components/public/PageHero.jsx';
import { SpotlightReels } from '@/components/public/SpotlightReels.jsx';
import { WhyChooseUs } from '@/components/public/WhyChooseUs.jsx';
import { useEffect, useState } from 'react';
import { siteText, withExtras } from '@/context/content.js';
export const resolveTestimonialImage = (e) => {
  if (!e || typeof e != 'string') return '';
  const r = e.trim();
  return r ? (r.startsWith('http') ? r : `${ASSET_URL}${r.startsWith('/') ? '' : '/'}${r}`) : '';
};
export const TestimonialWall = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    (async () => {
      try {
        const data = await (
          await fetch(`${API_URL}/testimonials`, {
            headers: {
              Accept: 'application/json',
            },
          })
        ).json();
        if (data.success && Array.isArray(data.data)) {
          setTestimonials(data.data.filter((item) => item.type !== 'video'));
        }
      } catch (error) {
        console.error('Failed to fetch testimonials:', error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);
  return isLoading || testimonials.length === 0 ? null : (
    <section className="pt-10 pb-16 bg-(--theme-bg) relative overflow-hidden">
      <style>{`
        @keyframes writeFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-15px, 15px, 0) scale(1.06); }
        }
        @keyframes writeFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(20px, -20px, 0) scale(1.05); }
        }
        .write-bg-one { animation: writeFloatOne 13s ease-in-out infinite; }
        .write-bg-two { animation: writeFloatTwo 15s ease-in-out infinite; }
      `}</style>
      <div className="write-bg-one pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-(--theme-primary)/5 blur-[120px]" />
      <div className="write-bg-two pointer-events-none absolute -left-20 bottom-1/4 h-80 w-80 rounded-full bg-(--theme-primary-soft)/8 blur-[100px]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-12 md:mb-16">
          <div className="text-center lg:text-left">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-sm">
              <p className="text-[10px] font-black tracking-[0.28em] uppercase text-[var(--theme-primary)]">{siteText('pages/Testimonials', 'verified_endorsements')}</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-extralight text-[var(--theme-text)] leading-[1.05] tracking-tight">
              {siteText('pages/Testimonials', 'clinical')}{' '}
              <br />
              <span className="font-serif italic text-[var(--theme-primary-soft)]">{siteText('pages/Testimonials', 'excellence')}</span>
            </h2>
          </div>
          <div className="w-full lg:max-w-lg mt-6 lg:mt-0 lg:ml-auto relative">
            <div className="absolute -top-8 -left-2 md:-top-16 md:-left-8 text-[var(--theme-primary)] opacity-[0.06] pointer-events-none select-none z-0">
              <svg className="w-28 h-28 md:w-40 md:h-40" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="pl-6 border-l-[3px] border-[var(--theme-primary)] text-lg md:text-xl text-[var(--theme-text)] italic font-light leading-relaxed relative z-10">
              {siteText('pages/Testimonials', 'testimonials_from_practitioners_who_have')}{' '}
              <strong className="font-semibold text-[var(--theme-primary)]">{siteText('pages/Testimonials', 'transformed')}</strong>
              {' '}{siteText('pages/Testimonials', 'their_clinical_approach_through_our')}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={item._id}
              className="group relative p-10 bg-white border border-(--theme-border) rounded-[30px] hover:shadow-[0_40px_80px_-15px_rgba(90,16,35,0.15)] transition-all duration-700 flex flex-col h-full hover:-translate-y-3"
            >
              <Quote className="absolute top-8 right-8 text-(--theme-border)/50 group-hover:text-(--theme-primary)/5 transition-colors duration-500 w-12 h-12" />
              <div className="relative z-10 grow">
                <div className="flex text-(--theme-primary-soft) mb-6">
                  {[...Array(5)].map((item2, index2) => (
                    <Star key={index2} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-(--theme-text)/80 text-sm md:text-base leading-relaxed italic mb-10 tracking-wide">
                  "{item.content}"
                </p>
              </div>
              <div className="mt-auto flex items-center gap-5 pt-8 border-t border-(--theme-border)/30">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md ring-1 ring-(--theme-border)/50">
                    <img loading="lazy" decoding="async"
                      src={resolveTestimonialImage(item.image)}
                      alt={item.name}
                      className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  {item.isVerified && (
                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                      <div className="bg-(--theme-primary) text-white rounded-full p-0.5">
                        <BadgeCheck size={12} strokeWidth={3} />
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-col">
                  <h4 className="text-[1.2rem] font-serif text-(--theme-primary) leading-none mb-1">{item.name}</h4>
                  <span className="text-[11px] font-black tracking-[0.25em] uppercase text-(--theme-brown-soft)">
                    {item.designation}
                  </span>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-0 h-0 border-b-20 border-r-20 border-b-(--theme-surface) border-r-transparent group-hover:border-b-(--theme-primary) transition-colors duration-500 rounded-br-xl" />
            </div>
          ))}
        </div>
        <div className="mt-24 text-center">
          <p className="text-(--theme-text)/30 text-[10px] font-bold tracking-[0.3em] uppercase">{siteText('pages/Testimonials', 'all_reviews_are_collected_from')}</p>
        </div>
      </div>
    </section>
  );
};
export const TESTIMONIAL_HIGHLIGHTS = withExtras(siteText('pages/Testimonials', 'TESTIMONIAL_HIGHLIGHTS'), [{ icon: <Star size={18} /> }, { icon: <ThumbsUp size={18} /> }, { icon: <Award size={18} /> }]);
export const TestimonialsPage = () => (
  <div className="bg-(--theme-bg) overflow-x-hidden w-full">
    <PageHero
      eyebrow={siteText('pages/Testimonials', 'testimonials')}
      title={siteText('pages/Testimonials', 'student')}
      accent="Success"
      description={siteText('pages/Testimonials', 'hear_directly_from_our_graduates')}
      highlights={TESTIMONIAL_HIGHLIGHTS}
    />
    <SpotlightReels />
    <TestimonialWall />
    <WhyChooseUs />
    <CredentialsSection />
  </div>
);
