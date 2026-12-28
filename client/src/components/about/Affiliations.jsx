import { Quote, Sparkles } from 'lucide-react';
export const Affiliations = () => {
  const e = [
    {
      img: '/bwssc-logo.png',
      alt: 'B&WSSC',
      scale: 1,
      title: 'Beauty & Wellness Sector Skill Council',
      desc: 'Our association with the Beauty & Wellness Sector Skill Council ensures that select programs are aligned with industry-recognized competency standards under the Government of India framework, enhancing employability and professional credibility.',
    },
    {
      img: '/university-of-messina.PNG',
      alt: 'University of Messina',
      scale: 1.35,
      title: 'University of Messina',
      desc: 'Our academic collaboration with the University of Messina reflects our commitment to global standards in aesthetic education, bringing international exposure and evidence-based practices to our learners.',
    },
    {
      img: '/dj-dental-logo.png',
      alt: 'DJ Dental College',
      scale: 1.35,
      title: 'DJ Dental College',
      desc: 'Our association with DJ Dental College strengthens our clinical foundation, enabling the integration of advanced dental sciences with facial aesthetic training.',
    },
    {
      img: '/fist-logo.png',
      alt: 'FIST',
      scale: 1.35,
      title: 'Federation of International Skill Training',
      desc: 'As part of the Federation of International Skill Training, we emphasize skill-based excellence, innovation, and pathways for global certification, empowering our learners to build careers beyond geographical boundaries.',
    },
    {
      img: '/iso-logo.png',
      alt: 'ISO',
      scale: 1.15,
      title: 'ISO Certification',
      desc: 'Additionally, our ISO certification underscores our commitment to structured quality management systems, ensuring consistency in education, training, and clinical delivery.',
    },
  ];
  return (
    <section className="py-16 bg-(--theme-surface) relative overflow-hidden">
      <style>{`
        .affil-icon { box-shadow: 0 2px 10px rgba(90,16,35,0.10); transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .affil-card:hover .affil-icon { transform: scale(1.1); box-shadow: 0 0 0 3px rgba(90,16,35,0.25), 0 4px 16px rgba(90,16,35,0.15); }
      `}</style>
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cream-pixels.png')] opacity-10 pointer-events-none z-0" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[150px] opacity-40 z-0" />
      <div className="max-w-8xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-8">
          <div className="flex items-center justify-center gap-3 text-(--theme-primary)">
            <Sparkles size={16} />
            <span className="text-[10px] font-black tracking-[0.4em] uppercase">{'Affiliations & Accreditations'}</span>
            <Sparkles size={16} />
          </div>
          <h2 className="text-5xl md:text-6xl font-extralight text-(--theme-text) leading-tight">
            {'Bridging Clinical Excellence with '}
            <br />
            <span className="font-serif italic text-(--theme-primary-soft)">Global Aesthetic Education Standards</span>
          </h2>
          <div className="relative inline-block mt-8">
            <Quote className="absolute -top-6 -left-5 text-(--theme-primary)/10 w-16 h-16" />
            <p className="text-(--theme-brown-soft) text-lg md:text-xl leading-relaxed italic z-10 relative">
              "The Aesthetic Institute of India stands as a benchmark of excellence, strengthened by strategic
              affiliations with reputed national and international organizations."
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {e.map((item, index) => (
            <div
              key={index}
              className="affil-card w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)] group p-10 bg-white/70 backdrop-blur-md border border-(--theme-border) rounded-3xl hover:border-(--theme-primary) hover:shadow-[0_40px_80px_-15px_rgba(90,16,35,0.1)] transition-all duration-500 relative overflow-hidden flex flex-col"
            >
              <div className="absolute -bottom-6 -right-6 opacity-[0.07] group-hover:opacity-[0.14] transform scale-[3] group-hover:scale-[3.5] transition-all duration-700 z-0">
                <img src={item.img} alt="" className="w-16 h-16 object-contain" />
              </div>
              <div className="relative z-10 flex flex-col">
                <div className="flex items-center gap-5 mb-6">
                  <div className="affil-icon w-14 h-14 md:w-16 md:h-16 shrink-0 rounded-full bg-white flex items-center justify-center overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.alt}
                      className="w-full h-full object-contain"
                      style={{
                        transform: `scale(${item.scale ?? 1.35})`,
                        transformOrigin: 'center',
                      }}
                    />
                  </div>
                  <h3 className="text-xl md:text-2xl font-serif text-(--theme-text) group-hover:text-(--theme-primary) transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>
                <div className="h-0.5 w-12 bg-(--theme-border) group-hover:bg-(--theme-primary) group-hover:w-full transition-all duration-700 mb-6" />
                <p className="text-(--theme-brown-soft) text-lg leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="p-10 md:p-14 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border-l-8 border-(--theme-primary) relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-(--theme-surface) to-transparent z-0" />
            <p className="text-(--theme-text) text-lg md:text-xl leading-relaxed relative z-10 font-serif italic text-center md:text-left">
              Together, these affiliations validate the credibility of the Aesthetic Institute of India while providing
              our learners with a distinct advantage through structured learning, global exposure, and industry-relevant
              expertise.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
