import { getBoot } from '@/context/content.js';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useEnrollModal } from '@/context/EnrollModal.jsx';
import { siteText } from '@/context/content.js';

// All slides show the same video. Only the visible one plays, and it carries on from where the last one was
const playActive = (swiper) => {
  const video = (slide) => slide?.querySelector('video');
  const now = video(swiper.slides[swiper.activeIndex]);
  const before = video(swiper.slides[swiper.previousIndex]);
  if (!now) return;
  if (before && before !== now) now.currentTime = before.currentTime;
  now.play().catch(() => {});
};
const pauseHidden = (swiper) =>
  swiper.slides.forEach((slide, index) => index !== swiper.activeIndex && slide.querySelector('video')?.pause());

const Heading = ({ index, ...props }) => (index === 0 ? <h1 {...props} /> : <h2 {...props} />);

/** True once the page has loaded, so the large video does not hold back the text and pictures. */
function usePageLoaded() {
  const [loaded, setLoaded] = useState(() => document.readyState === 'complete');
  useEffect(() => {
    if (loaded) return undefined;
    const done = () => setLoaded(true);
    window.addEventListener('load', done);
    return () => window.removeEventListener('load', done);
  }, [loaded]);
  return loaded;
}

export const HeroSlider = () => {
  const { openEnrollModal } = useEnrollModal();
  const pageLoaded = usePageLoaded();
  // Slides are loaded before the first page is drawn (see main.jsx)
  const slides = getBoot().slides.map((item) => ({
    badge: item.tagline || '',
    title: item.title,
    description: item.subtitle || '',
    image: item.image,
  }));
  return (
    <section className="relative overflow-hidden w-full h-auto lg:h-[82vh] lg:min-h-150">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        onSlideChange={playActive}
        onSlideChangeTransitionEnd={pauseHidden}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        spaceBetween={0}
        slidesPerView={1}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        autoplay={{
          delay: 5e3,
          disableOnInteraction: false,
        }}
        loop
        className="hero-swiper h-full"
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col lg:block w-full h-full bg-transparent lg:bg-transparent">
              <div className="relative w-full h-[45vh] sm:h-[50vh] lg:h-full lg:absolute lg:inset-0 bg-cover bg-center shrink-0">
                <video
                  autoPlay={index === 0}
                  loop
                  muted
                  playsInline
                  preload="none"
                  poster={item.image}
                  src={pageLoaded ? siteText('home/HeroSlider', 'src_web_page_mp4') : undefined}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/10 lg:bg-black/25" />
                <div className="absolute inset-0 hidden lg:block bg-linear-to-r from-[#111111]/88 via-[#111111]/35 to-transparent" />
                <div className="absolute inset-0 hidden lg:block bg-linear-to-t from-black/50 via-transparent to-black/10" />
                <div className="hero-glow-one absolute -left-20 top-12 h-56 w-56 rounded-full bg-white/10 blur-3xl opacity-50 hidden lg:block" />
                <div className="hero-glow-two absolute bottom-10 right-12 h-72 w-72 rounded-full bg-(--theme-primary-soft)/10 blur-3xl opacity-50 hidden lg:block" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white to-transparent lg:hidden" />
              </div>
              <div className="relative z-10 flex h-full flex-1 flex-col justify-center items-center lg:items-start px-5 py-10 sm:px-12 lg:px-20 lg:pb-45 lg:pt-4 bg-white lg:bg-transparent -mt-10 lg:mt-0">
                <div className="max-w-3xl animate-fade-in-up w-full text-center lg:text-left">
                  <span className="inline-flex items-center rounded-full border border-(--theme-primary)/20 bg-(--theme-primary)/10 text-(--theme-primary) lg:border-white/25 lg:bg-white/10 lg:text-white/90 px-3.5 py-1.5 text-[8.5px] sm:text-[9.5px] md:text-[11px] font-black uppercase tracking-[0.25em] backdrop-blur-md">
                    {item.badge}
                  </span>
                  {/* A page has one h1: the first slide. The others look the same */}
                  <Heading index={index} className="mt-3 md:mt-5 max-w-2xl mx-auto lg:mx-0 text-[1.85rem] sm:text-4xl md:text-6xl lg:text-6xl font-bold leading-[1.1] md:leading-[0.95] tracking-tight md:tracking-[-0.04em] text-gray-900 lg:text-white uppercase">
                    {item.title}
                  </Heading>
                  <p className="mt-3 md:mt-5 max-w-xl mx-auto lg:mx-0 text-[13px] sm:text-base md:text-xl font-medium lg:font-light text-gray-700 lg:text-white/85 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-5 md:mt-8 flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto sm:mx-auto lg:mx-0">
                    <button
                      onClick={openEnrollModal}
                      className="bg-(--theme-primary) text-white px-6 md:px-10 py-3 md:py-4 rounded-full font-black text-[10px] md:text-sm tracking-[0.2em] md:tracking-[0.22em] transition-all hover:bg-(--theme-primary-dark) hover:-translate-y-0.5 active:scale-95 shadow-2xl flex items-center justify-center gap-2 group w-full sm:w-auto shrink-0"
                    >{siteText('home/HeroSlider', 'enroll_now')}<ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <Link to="/courses" className="w-full sm:w-auto block shrink-0">
                      <button className="border border-(--theme-primary) text-(--theme-primary) hover:bg-(--theme-primary) hover:text-white lg:border-white/30 lg:bg-white/10 lg:backdrop-blur-md lg:text-white px-6 md:px-10 py-3 md:py-4 rounded-full font-black text-[10px] md:text-sm tracking-[0.2em] md:tracking-[0.22em] transition-all lg:hover:bg-white lg:hover:text-(--theme-primary) w-full h-full flex items-center justify-center whitespace-nowrap">{siteText('home/HeroSlider', 'view_courses')}</button>
                    </Link>
                  </div>
                </div>
                <div className="sm:hidden flex flex-col gap-px rounded-2xl border border-black/10 bg-black/5 shadow-sm overflow-hidden pointer-events-auto w-full max-w-sm mt-6 mb-2 mx-auto">
                  <div className="flex justify-between items-center px-4 py-2.5 bg-white">
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">{siteText('home/HeroSlider', 'training_style')}</p>
                    <p className="text-[10px] font-bold text-gray-900 text-right">{siteText('home/HeroSlider', 'live_clinical_exposure')}</p>
                  </div>
                  <div className="flex justify-between items-center px-4 py-2.5 bg-white">
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">{siteText('home/HeroSlider', 'learning_focus')}</p>
                    <p className="text-[10px] font-bold text-gray-900 text-right">{siteText('home/HeroSlider', 'advanced_aesthetic_practice')}</p>
                  </div>
                  <div className="flex justify-between items-center px-4 py-2.5 bg-white">
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-500">{siteText('home/HeroSlider', 'career_support')}</p>
                    <p className="text-[10px] font-bold text-gray-900 text-right">{siteText('home/HeroSlider', 'certification_and_guidance')}</p>
                  </div>
                </div>
                <div className="lg:absolute lg:left-6 lg:right-6 lg:bottom-16 z-20 lg:px-12 xl:left-20 xl:right-20 pointer-events-none hidden sm:block mt-8 lg:mt-0 w-full lg:w-auto">
                  <div className="sm:grid grid-cols-3 gap-1 rounded-3xl border border-black/10 lg:border-white/15 bg-black/5 lg:bg-white/8 p-4 backdrop-blur-lg shadow-sm lg:shadow-[0_20px_60px_rgba(0,0,0,0.3)] md:gap-4 md:p-5 pointer-events-auto max-w-3xl lg:max-w-none mx-auto lg:mx-0">
                    <div className="rounded-[18px] border border-transparent lg:border-white/10 bg-white lg:bg-black/15 px-4 py-3 flex flex-col justify-center">
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 lg:text-white/50 mb-1">{siteText('home/HeroSlider', 'training_style')}</p>
                      <p className="text-xs lg:text-base font-bold text-gray-900 lg:text-white leading-tight">{siteText('home/HeroSlider', 'live_clinical_exposure')}</p>
                    </div>
                    <div className="rounded-[18px] border border-transparent lg:border-white/10 bg-white lg:bg-black/15 px-4 py-3 flex flex-col justify-center">
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 lg:text-white/50 mb-1">{siteText('home/HeroSlider', 'learning_focus')}</p>
                      <p className="text-xs lg:text-base font-bold text-gray-900 lg:text-white leading-tight">{siteText('home/HeroSlider', 'advanced_aesthetic_practice')}</p>
                    </div>
                    <div className="rounded-[18px] border border-transparent lg:border-white/10 bg-white lg:bg-black/15 px-4 py-3 flex flex-col justify-center">
                      <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-500 lg:text-white/50 mb-1">{siteText('home/HeroSlider', 'career_support')}</p>
                      <p className="text-xs lg:text-base font-bold text-gray-900 lg:text-white leading-tight">{siteText('home/HeroSlider', 'certification_and_guidance')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        <div className="absolute top-1/2 -translate-y-1/2 left-4 md:left-8 z-20 hidden md:flex flex-col gap-4">
          <button className="swiper-button-prev-custom w-12 h-12 rounded-full border border-white/30 bg-black/20 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:bg-(--theme-primary) hover:border-(--theme-primary) hover:scale-105 cursor-pointer">
            <span className="rotate-180">→</span>
          </button>
        </div>
        <div className="absolute top-1/2 -translate-y-1/2 right-4 md:right-8 z-20 hidden md:flex">
          <button className="swiper-button-next-custom w-12 h-12 rounded-full border border-white/30 bg-black/20 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:bg-(--theme-primary) hover:border-(--theme-primary) hover:scale-105 cursor-pointer">
            <span>→</span>
          </button>
        </div>
      </Swiper>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes bgDriftHeroOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(18px, -20px, 0) scale(1.08); }
        }
        @keyframes bgDriftHeroTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-20px, 18px, 0) scale(1.06); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hero-glow-one {
          animation: bgDriftHeroOne 10s ease-in-out infinite;
        }
        .hero-glow-two {
          animation: bgDriftHeroTwo 12s ease-in-out infinite;
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-out forwards;
        }
        .hero-swiper .swiper-pagination-bullet {
          background: var(--theme-primary) !important;
          opacity: 0.5;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          width: 32px;
          border-radius: 4px;
        }
        .hero-swiper .swiper-pagination {
            bottom: 30px !important;
        }
      `,
        }}
      />
    </section>
  );
};
