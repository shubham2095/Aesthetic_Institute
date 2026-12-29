import { API_URL } from '@/config';
import { BadgeCheck, Play, Quote, Star, X } from 'lucide-react';
import { Instagram } from '@/components/public/icons/brand';
import { Link } from 'react-router';
import { loadInstagramScript } from '@/utils/instagram.js';
import { useEffect, useRef, useState } from 'react';
import { siteText } from '@/context/content.js';
export const ReelEmbed = ({ url, onReady, interactive = true }) => {
  const ref = useRef(null);
  const [embedState, setEmbedState] = useState('loading');
  useEffect(() => {
    let u = false;
    setEmbedState('loading');
    loadInstagramScript().then(() => {
      u || window.instgrm?.Embeds?.process();
    });
    const p = ref.current;
    let h;
    const x = (y) => {
      const w = () => {
        const j = parseInt(y.style.height || y.getAttribute('height') || '0', 10);
        if (j > 0) {
          setEmbedState('ready');
          onReady?.(j);
        }
      };
      w();
      h = new MutationObserver(w);
      h.observe(y, {
        attributes: true,
        attributeFilter: ['style', 'height'],
      });
    };
    const g = p
      ? new MutationObserver(() => {
          const y = p.querySelector('iframe');
          if (y && !h) {
            x(y);
          }
        })
      : null;
    g?.observe(p, {
      childList: true,
      subtree: true,
    });
    const v = setTimeout(() => {
      u || setEmbedState((y) => (y === 'ready' ? y : 'failed'));
    }, 8e3);
    return () => {
      u = true;
      g?.disconnect();
      h?.disconnect();
      clearTimeout(v);
    };
  }, [url]);
  return (
    <div
      ref={ref}
      className={`relative flex w-full min-h-[460px] justify-center overflow-hidden rounded-[3px] ${interactive ? '' : 'pointer-events-none'}`}
    >
      {embedState !== 'ready' && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-(--theme-surface)">
          {embedState === 'loading' ? (
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-(--theme-primary)/20 border-t-(--theme-primary)" />
          ) : (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 text-(--theme-primary) transition-opacity hover:opacity-70"
            >
              <Instagram size={28} />
              <span className="text-[11px] font-black uppercase tracking-[0.2em]">{siteText('shared/SpotlightReels', 'view_on_instagram')}</span>
            </a>
          )}
        </div>
      )}
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{
          background: '#FFF',
          border: 0,
          borderRadius: '3px',
          margin: '0 auto',
          maxWidth: '540px',
          minWidth: '326px',
          width: '100%',
        }}
      />
    </div>
  );
};
export const REEL_WIDTH_OFFSET = 64;
export const REEL_HEIGHT_A = 150;
export const REEL_HEIGHT_B = 420;
export const REEL_HEIGHT_C = 320;
export const ReelCard = ({ review, onOpen }) => {
  const [cardHeight, setCardHeight] = useState(null);
  const c = cardHeight ? Math.max(cardHeight - REEL_WIDTH_OFFSET - REEL_HEIGHT_A, REEL_HEIGHT_C) : REEL_HEIGHT_B;
  return (
    <div
      role={siteText('shared/SpotlightReels', 'button')}
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          onOpen();
        }
      }}
      style={{
        height: `${c}px`,
      }}
      className="group relative w-full cursor-pointer overflow-hidden rounded-[30px] border border-(--theme-border) bg-(--theme-surface) shadow-[0_24px_60px_-15px_rgba(90,16,35,0.15)] transition-all duration-700 hover:-translate-y-3 hover:shadow-[0_40px_80px_-15px_rgba(90,16,35,0.25)]"
    >
      <div
        style={{
          marginTop: `-${REEL_WIDTH_OFFSET}px`,
        }}
      >
        <ReelEmbed url={review.videoUrl} interactive={false} onReady={setCardHeight} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-linear-to-b from-black/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-black/60 via-black/5 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-4">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.25em] text-white backdrop-blur-md">
          <Instagram size={11} />
          {' '}{siteText('shared/SpotlightReels', 'reel')}
        </span>
        {review?.isVerified && (
          <span className="inline-flex items-center justify-center rounded-full bg-black/40 p-1.5 backdrop-blur-md">
            <BadgeCheck size={14} className="text-white" strokeWidth={2.5} />
          </span>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white shadow-[0_0_40px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-white group-hover:text-(--theme-primary)">
          <Play fill="currentColor" size={22} className="ml-1" />
        </div>
      </div>
    </div>
  );
};
export const VideoModal = ({ url, onClose }) => {
  useEffect(() => {
    const i = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', i);
    const l = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', i);
      document.body.style.overflow = l;
    };
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="relative w-full max-w-[420px]" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-4 -right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-(--theme-primary) shadow-lg transition hover:bg-(--theme-primary) hover:text-white"
        >
          <X size={18} strokeWidth={2.5} />
        </button>
        <div className="max-h-[85vh] overflow-y-auto rounded-[20px] bg-white p-1 shadow-2xl">
          <ReelEmbed url={url} />
        </div>
      </div>
    </div>
  );
};
export const SpotlightReels = ({ endpoint = 'testimonials', limit, viewMoreHref }) => {
  const [reels, setReels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState(null);
  useEffect(() => {
    setIsLoading(true);
    (async () => {
      try {
        const data = await (
          await fetch(`${API_URL}/${endpoint}`, {
            headers: {
              Accept: 'application/json',
            },
          })
        ).json();
        if (data.success && Array.isArray(data.data)) {
          setReels(data.data.filter((item) => !item.type || item.type === 'video'));
        }
      } catch (error) {
        console.error(`Failed to fetch ${endpoint}:`, error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [endpoint]);
  const x = (w) => typeof w == 'string' && /instagram\.com/.test(w);
  const g = (w) => {
    if (!w) return null;
    const j = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const C = w.match(j);
    return C && C[2].length === 11 ? C[2] : null;
  };
  const v = (w, j) => {
    const C = g(w);
    return C
      ? `https://img.youtube.com/vi/${C}/maxresdefault.jpg`
      : '/uploads/stock/photo-1622253692010-333f2da6031d-800.jpg';
  };
  if (isLoading || reels.length === 0) return null;
  const y = limit ? reels.slice(0, limit) : reels;
  return (
    <section className="py-16 bg-(--theme-bg) relative overflow-hidden">
      <style>{`
        @keyframes videoFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(20px, -20px, 0) scale(1.05); }
        }
        @keyframes videoFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-15px, 20px, 0) scale(1.08); }
        }
        .video-bg-one { animation: videoFloatOne 12s ease-in-out infinite; }
        .video-bg-two { animation: videoFloatTwo 14s ease-in-out infinite; }
      `}</style>
      <div className="video-bg-one pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-(--theme-primary)/5 blur-[120px]" />
      <div className="video-bg-two pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-(--theme-primary-soft)/8 blur-[120px]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16 md:mb-20">
          <div className="text-center lg:text-left">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-sm">
              <p className="text-[10px] font-black tracking-[0.28em] uppercase text-[var(--theme-primary)]">{siteText('shared/SpotlightReels', 'clinical_spotlights')}</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-extralight text-[var(--theme-text)] leading-[1.05] tracking-tight">
              {siteText('shared/SpotlightReels', 'professional')}{' '}
              <br />
              <span className="font-serif italic text-[var(--theme-primary-soft)]">{siteText('shared/SpotlightReels', 'perspectives')}</span>
            </h2>
          </div>
          <div className="w-full lg:max-w-lg mt-6 lg:mt-0 lg:ml-auto relative">
            <div className="absolute -top-8 -left-2 md:-top-16 md:-left-8 text-[var(--theme-primary)] opacity-[0.06] pointer-events-none select-none z-0">
              <svg className="w-28 h-28 md:w-40 md:h-40" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <p className="pl-6 border-l-[3px] border-[var(--theme-primary)] text-lg md:text-xl text-[var(--theme-text)] italic font-light leading-relaxed relative z-10">
              {siteText('shared/SpotlightReels', 'real_outcomes_and_insights_shared')}{' '}
              <strong className="font-semibold text-[var(--theme-primary)]">{siteText('shared/SpotlightReels', 'master')}</strong>
              {' '}{siteText('shared/SpotlightReels', 'practitioners')}
            </p>
          </div>
        </div>
        {viewMoreHref && (
          <div className="flex justify-center md:justify-end -mt-8 mb-12 md:mb-16">
            <Link to={viewMoreHref}>
              <button className="border border-[var(--theme-primary)] bg-[var(--theme-primary)] px-12 py-4 rounded-md text-[11px] font-black tracking-[0.3em] text-white hover:bg-[var(--theme-primary-dark)] hover:border-[var(--theme-primary-dark)] transition-all uppercase shadow-[0_12px_28px_rgba(90,16,35,0.2)]">{siteText('shared/SpotlightReels', 'view_more')}</button>
            </Link>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full items-start">
          {y.map((item, index) =>
            x(item.videoUrl) ? (
              <ReelCard key={item._id} review={item} onOpen={() => setActiveVideo(item.videoUrl)} />
            ) : (
              <div
                key={item._id}
                className="group relative bg-white border border-(--theme-border) rounded-[30px] overflow-hidden hover:shadow-[0_40px_80px_-15px_rgba(90,16,35,0.15)] transition-all duration-700 flex flex-col hover:-translate-y-3"
              >
                <a
                  href={item.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative w-full aspect-video block overflow-hidden bg-black cursor-pointer"
                  aria-label={`Watch testimonial from ${item.name}`}
                >
                  <img loading="lazy" decoding="async"
                    src={v(item.videoUrl, item.image)}
                    alt={item.name}
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1500 ease-out"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/10 transition-colors duration-700" />
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 transform group-hover:scale-110 group-hover:bg-[#FF0000]/90 group-hover:border-[#FF0000] shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-500">
                      <Play fill="currentColor" size={24} className="ml-1" />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 z-20 pointer-events-none">
                    <div className="bg-black/60 backdrop-blur-md border border-white/20 text-white text-[9px] font-black px-3 py-1.5 tracking-widest rounded-full uppercase flex items-center gap-1.5 shadow-lg">
                      <span className="text-[#FF0000]">
                        <Play fill="currentColor" size={8} />
                      </span>{siteText('shared/SpotlightReels', 'youtube')}</div>
                  </div>
                </a>
                <div className="p-8 md:p-10 flex flex-col flex-1 relative bg-white transition-colors duration-500">
                  <Quote className="absolute top-10 right-10 text-(--theme-border)/30 group-hover:text-(--theme-primary)/5 transition-colors duration-700 w-16 h-16 pointer-events-none" />
                  <div className="flex text-(--theme-primary-soft) mb-6 relative z-10 transition-colors group-hover:text-(--theme-primary)">
                    {[...Array(5)].map((item2, index2) => (
                      <Star key={index2} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-(--theme-text)/80 text-sm md:text-[1.05rem] leading-[1.8] italic mb-8 tracking-wide relative z-10 flex-1">
                    "{item.content}"
                  </p>
                  <div className="flex items-center gap-4 pt-8 border-t border-(--theme-border) relative z-10 mt-auto">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <h4 className="text-[1.2rem] font-serif text-(--theme-primary) leading-none mb-1">
                          {item.name}
                        </h4>
                        {item.isVerified && <BadgeCheck size={14} className="text-(--theme-primary)" strokeWidth={3} />}
                      </div>
                      <span className="text-[11px] font-black tracking-[0.25em] uppercase text-(--theme-brown-soft) mt-1">
                        {item.designation}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ),
          )}
        </div>
      </div>
      {activeVideo && <VideoModal url={activeVideo} onClose={() => setActiveVideo(null)} />}
    </section>
  );
};
