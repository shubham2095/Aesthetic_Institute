import {
  ArrowRight,
  Award,
  ChartColumn,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Microscope,
  ShieldCheck,
  Star,
  UserCheck,
  Users,
  Zap,
} from 'lucide-react';
import { Autoplay, Navigation, Scrollbar } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { cloneElement } from 'react';
import { useEnrollModal } from '@/context/EnrollModal.jsx';
export const WhyChooseUs = () => {
  const { openEnrollModal } = useEnrollModal();
  const r = [
    {
      id: '01',
      icon: <Users size={24} />,
      title: 'Extensive Hands-On Clinical Training',
      desc: 'Unlike institutes offering limited demonstration-based exposure, we emphasize intensive training on real patients.',
      details: ['Repeated practice for confidence', 'Real clinical scenarios', 'Mastery over observation'],
    },
    {
      id: '02',
      icon: <Microscope size={24} />,
      title: 'Integrated & Comprehensive Curriculum',
      desc: 'A holistic approach merging multiple aspects of aesthetic medicine into one structured program.',
      details: ['Facial assessment methods', 'Injectables (Botox & Fillers)', 'Device-based treatments'],
    },
    {
      id: '03',
      icon: <UserCheck size={24} />,
      title: 'Personalized Mentorship & Small Batches',
      desc: 'Quality learning through a low student-to-mentor ratio ensuring high learning outcomes.',
      details: ['Individual attention', 'Direct supervision', 'Continuous feedback'],
    },
    {
      id: '04',
      icon: <ChartColumn size={24} />,
      title: 'Consultation & Patient Conversion',
      desc: 'Focusing on communication skills and business strategies often overlooked in conventional programs.',
      details: ['Counselling techniques', 'Treatment planning', 'Improve conversion rates'],
    },
    {
      id: '05',
      icon: <Zap size={24} />,
      title: 'Real-World Practice Readiness',
      desc: 'Preparing you to confidently step into a clinical setup or start your own successful practice.',
      details: ['Clinic workflows', 'Pricing strategies', 'Complication management'],
    },
    {
      id: '06',
      icon: <ShieldCheck size={24} />,
      title: 'Confidence-Oriented Approach',
      desc: 'Focusing on skill mastery rather than just certification to transform you into a practitioner.',
      details: ['Independent performance', 'Supportive environment', 'Result-driven focus'],
    },
    {
      id: '07',
      icon: <Award size={24} />,
      title: 'Confidence-Oriented Training Approach',
      desc: 'The core philosophy of Aesthetic Institute of India is to build confidence through practice and mentorship.',
      details: [
        'Independent performance under supervision',
        'Supportive learning environment',
        'Focusing on skill mastery',
      ],
    },
  ];
  return (
    <section className="pt-10 pb-2 md:py-2 bg-[var(--theme-bg)] relative overflow-hidden">
      <div className="absolute top-20 right-[-2%] text-[15rem] font-serif italic text-[var(--theme-primary)]/5 select-none pointer-events-none z-0">
        Distinction
      </div>
      <div className="max-w-8xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-4 lg:mb-12">
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 text-[var(--theme-primary)]">
              <Star size={18} fill="currentColor" />
              <span className="text-[16px] md:text-[18px] font-black tracking-[0.35em] uppercase">Why Choose Us</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extralight text-[var(--theme-text)] leading-tight tracking-tight max-w-xl mx-auto lg:mx-0">
              {'Bridging the Gap '}
              <br />
              <span className="font-serif italic text-[var(--theme-primary)]">{'Theory & Practice'}</span>
            </h2>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center relative mt-6 lg:mt-0">
            <div className="relative z-10">
              <p className="pl-6 md:pl-8 border-l-[3px] border-[var(--theme-primary)] text-lg md:text-xl text-[var(--theme-text)] italic font-light leading-relaxed mb-6">
                {'"In today’s competitive aesthetic industry, a practitioner’s success depends on their '}
                <strong className="font-semibold text-[var(--theme-primary)]">confidence</strong>
                {' in performing procedures, understanding facial aesthetics, and effectively managing patients."'}
              </p>
              <p className="pl-6 md:pl-8 text-[var(--theme-brown-soft)] text-base md:text-lg leading-relaxed font-medium">
                Aesthetic Institute of India is designed to ensure that students are not just certified, but truly
                practice-ready.
              </p>
            </div>
          </div>
        </div>
        <div className="relative group/slider pb-12">
          <style
            dangerouslySetInnerHTML={{
              __html: `
            .why-swiper .swiper-scrollbar {
              background: var(--theme-border);
              height: 2px !important;
              bottom: 0 !important;
              opacity: 1 !important;
            }
            .why-swiper .swiper-scrollbar-drag {
              background: var(--theme-primary) !important;
            }
            .why-swiper-next, .why-swiper-prev {
              color: var(--theme-primary);
              background: white;
              width: 50px;
              height: 50px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 10px 30px rgba(0,0,0,0.1);
              position: absolute;
              top: 50%;
              transform: translateY(-50%);
              z-index: 20;
              cursor: pointer;
              transition: all 0.3s ease;
              border: 1px solid var(--theme-border);
            }
            .why-swiper-next { right: -25px; }
            .why-swiper-prev { left: -25px; }
            .why-swiper-next:hover, .why-swiper-prev:hover {
              background: var(--theme-primary);
              color: white;
            }
            .why-swiper-next.swiper-button-disabled, .why-swiper-prev.swiper-button-disabled {
              opacity: 0;
              pointer-events: none;
            }
            @media (max-width: 1024px) {
              .why-swiper-next, .why-swiper-prev { display: none; }
            }
            .why-swiper .swiper-slide {
              height: auto !important;
              display: flex !important;
            }
          `,
            }}
          />
          <Swiper
            modules={[Scrollbar, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1.1}
            scrollbar={{
              draggable: true,
              hide: false,
            }}
            navigation={{
              nextEl: '.why-swiper-next',
              prevEl: '.why-swiper-prev',
            }}
            autoplay={{
              delay: 4e3,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                spaceBetween: 30,
              },
              768: {
                slidesPerView: 2.2,
                spaceBetween: 40,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
            }}
            className="why-swiper !overflow-visible"
          >
            {r.map((item, index) => (
              <SwiperSlide key={index} className="flex h-full">
                <div className="group relative p-8 md:p-10 bg-white border border-[var(--theme-border)] rounded-2xl hover:shadow-[0_32px_64px_-16px_rgba(90,16,35,0.12)] transition-all duration-500 flex flex-col h-full overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                    <span className="text-8xl font-serif italic text-[var(--theme-primary)]">{item.id}</span>
                  </div>
                  <div className="flex items-center gap-5 mb-6 relative z-10">
                    <div className="w-14 h-14 shrink-0 bg-[var(--theme-surface)] text-[var(--theme-primary)] rounded-2xl flex items-center justify-center group-hover:bg-[var(--theme-primary)] group-hover:text-white transition-all duration-500 shadow-sm rotate-3 group-hover:rotate-0">
                      {cloneElement(item.icon, {
                        size: 24,
                      })}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors leading-tight relative z-10">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[var(--theme-brown-soft)] text-base md:text-md leading-relaxed flex-grow relative z-10">
                    {item.desc}
                  </p>
                  <ul className="space-y-3 pt-6 border-t border-[var(--theme-border)]/40 relative z-10">
                    {item.details.map((item2, index2) => (
                      <li
                        key={index2}
                        className="flex items-center gap-3 text-[10px] md:text-xs font-black tracking-widest text-[var(--theme-text)] uppercase group-hover:text-[var(--theme-primary)] transition-colors"
                      >
                        <div className="p-0.5 rounded-full bg-[var(--theme-primary)]/5">
                          <CircleCheck size={14} className="text-[var(--theme-primary)]" />
                        </div>
                        {item2}
                      </li>
                    ))}
                  </ul>
                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--theme-primary)] transition-all duration-500 group-hover:w-full" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="why-swiper-prev shadow-lg">
            <ChevronLeft size={24} />
          </div>
          <div className="why-swiper-next shadow-lg">
            <ChevronRight size={24} />
          </div>
        </div>
        <div className="mt-8 md:mt-12 p-8 md:p-12 bg-[var(--theme-surface)] rounded-sm relative overflow-hidden text-center md:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-8">
              <h4 className="text-3xl md:text-4xl font-extralight text-[var(--theme-text)] leading-snug">
                {'What truly matters is the ability to '}
                <span className="font-serif italic text-[var(--theme-primary)]">perform confidently</span>, make
                accurate clinical decisions, and effectively manage patients.
              </h4>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <button
                onClick={openEnrollModal}
                className="group bg-[var(--theme-primary)] text-white px-12 py-5 rounded-full text-xs font-black tracking-[0.2em] uppercase transition-all hover:bg-[var(--theme-primary-dark)] hover:shadow-2xl active:scale-95 flex items-center gap-3"
              >
                ENROLL ME
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
          <div className="absolute -bottom-10 -right-10 text-9xl font-serif italic text-[var(--theme-primary)]/5 pointer-events-none">
            AII
          </div>
        </div>
      </div>
    </section>
  );
};
