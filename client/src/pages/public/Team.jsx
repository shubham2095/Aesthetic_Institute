import { TEAM_DATA } from '@/data/team.js';
import { siteText } from '@/context/content.js';
export const TeamPage = () => {
  const e = TEAM_DATA.professionals || [];
  return (
    <>
      <style>{`
        @keyframes cardIn {
          from { opacity:0; transform:translateY(22px); }
          to   { opacity:1; transform:translateY(0);    }
        }

        /* ── Card wrapper ── */
        .tm-wrap {
          opacity: 0;
          animation: cardIn 0.5s cubic-bezier(0.22,1,0.36,1) forwards;
          display: flex;
          flex-direction: column;
          height: 100%;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 18px rgba(90,16,35,0.10), 0 1px 4px rgba(0,0,0,0.06);
          transition: box-shadow 0.32s ease, transform 0.32s ease;
          background: #fff;
        }
        .tm-wrap:hover {
          box-shadow: 0 12px 36px rgba(90,16,35,0.18), 0 2px 8px rgba(0,0,0,0.08);
          transform: translateY(-4px);
        }

        /* ── Photo container ── */
        .tm-photo {
          position: relative;
          overflow: hidden;
          aspect-ratio: 3/4;
          background: #fff;
          flex-shrink: 0;
        }
        .tm-photo img {
          width:100%; height:100%;
          object-fit:cover; object-position:center 20%;
          display:block;
          transition: transform 0.55s ease;
        }
        .tm-wrap:hover .tm-photo img { transform: scale(1.06); }

        /* ── Hover overlay (desktop) ── */
        .tm-hover {
          position: absolute;
          inset: 0;
          background: linear-gradient(0deg, rgba(60,8,20,0.82) 0%, rgba(90,16,35,0.55) 55%, transparent 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 22px 18px;
          opacity: 0;
          transform: translateY(8px);
          transition: opacity 0.38s ease, transform 0.38s ease;
          pointer-events: none;
          overflow-y: auto;
        }
        .tm-wrap:hover .tm-hover {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }
        .tm-hover::-webkit-scrollbar { width:3px; }
        .tm-hover::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.25); border-radius:4px; }

        /* ── Info block ── */
        .tm-info {
          flex: 1;
          padding: 16px 14px 20px;
          text-align: center;
          background: #fff;
          border-top: 2px solid rgba(90,16,35,0.08);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          min-width: 0;
        }

        .tm-name {
          font-family: 'Fraunces', serif;
          font-weight: 700;
          color: var(--theme-text);
          line-height: 1.3;
          word-break: break-word;
          width: 100%;
          font-size: clamp(0.82rem, 1.8vw, 1.1rem);
        }

        .tm-role {
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: var(--theme-primary);
          word-break: break-word;
          width: 100%;
        }

        .tm-badges {
          display: flex;
          flex-direction: column;
          gap: 3px;
          width: 100%;
        }

        .tm-badge {
          font-size: 0.65rem;
          font-weight: 500;
          line-height: 1.5;
          color: rgba(90,16,35,0.7);
          text-align: center;
          word-break: break-word;
          letter-spacing: 0.01em;
        }

        /* ══ MOBILE  ≤ 639px ══ */
        @media (max-width: 639px) {
          .tm-name { font-size: 0.95rem; }
          .tm-info { padding: 13px 12px 16px; gap: 7px; }
        }

        /* ══ TABLET  640–1023px ══ */
        @media (min-width: 640px) and (max-width: 1023px) {
          .tm-info { padding: 12px 10px 16px; gap: 6px; }
          .tm-name { font-size: clamp(0.82rem, 2vw, 1rem); }
          .tm-badge { font-size: 0.62rem; padding: 3px 7px; }
        }
      `}</style>
      <div
        className="min-h-screen overflow-x-hidden"
        style={{
          background: 'linear-gradient(160deg,#fdf8f6 0%,#f0e6e1 100%)',
        }}
      >
        <div
          className="pt-16 pb-10 md:pt-24 md:pb-16 px-5 text-center t-fade"
          style={{
            animationDelay: '0s',
          }}
        >
          <div className="inline-flex items-center gap-3 mb-6 px-5 py-2 rounded-full border border-(--theme-border) bg-white/80">
            <span className="w-6 h-px bg-(--theme-primary)" />
            <span className="theme-section-note">{siteText('pages/Team', 'meet_our_professionals')}</span>
            <span className="w-6 h-px bg-(--theme-primary)" />
          </div>
          <h1 className="theme-heading font-[Fraunces] text-3xl sm:text-5xl md:text-6xl xl:text-7xl leading-[1.05] uppercase tracking-[-0.03em] mb-4 md:mb-5">
            {siteText('pages/Team', 'the_visionaries')}{' '}
            <br />
            <em
              className="theme-heading-accent normal-case"
              style={{
                fontStyle: 'italic',
              }}
            >{siteText('pages/Team', 'behind_clinical_mastery')}</em>
          </h1>
          <p className="theme-subtext text-base md:text-lg max-w-xl mx-auto mb-8 md:mb-10">{siteText('pages/Team', 'world_class_clinicians_educators_and')}</p>
          <div
            className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl border border-(--theme-border) bg-white"
            style={{
              boxShadow: '0 4px 20px rgba(90,16,35,0.08)',
            }}
          >
            <img loading="lazy" decoding="async"
              src={siteText('pages/Team', 'src_bwssc_logo_png')}
              alt={siteText('pages/Team', 'b_wssc')}
              style={{
                height: '40px',
                width: 'auto',
                objectFit: 'contain',
              }}
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
            <div className="text-left">
              <p
                className="theme-section-note"
                style={{
                  fontSize: '8px',
                }}
              >{siteText('pages/Team', 'affiliated_with')}</p>
              <p className="font-bold text-sm text-(--theme-text)">{siteText('pages/Team', 'b_wssc')}</p>
            </div>
          </div>
        </div>
        <div className="pb-16 md:pb-24 px-4 sm:px-6 md:px-14 lg:px-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 items-stretch">
            {e.map((item, index) => {
              const l = item.photo;
              const c = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=5a1023&color=fff&size=600`;
              const d = item.position || null;
              const u = item.education;
              const p = item.photoPosition || 'center 20%';
              const h = item.photoZoom > 1 ? { transform: `scale(${item.photoZoom})`, objectPosition: 'center center' } : {};
              return (
                <div
                  key={index}
                  className="tm-wrap"
                  style={{
                    animationDelay: `${index * 0.05}s`,
                  }}
                >
                  <div className="tm-photo">
                    <img loading="lazy" decoding="async"
                      src={l}
                      alt={item.name}
                      style={{
                        objectPosition: p,
                        ...h,
                      }}
                      onError={(event) => {
                        event.target.onerror = null;
                        event.target.src = c;
                      }}
                    />
                    <div className="tm-hover">
                      {item.description?.map((x, g) => (
                        <p
                          key={g}
                          style={{
                            fontSize: '0.82rem',
                            color: g === 0 ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.80)',
                            lineHeight: 1.7,
                            marginBottom: g < item.description.length - 1 ? '8px' : 0,
                            fontWeight: g === 0 ? 600 : 400,
                          }}
                        >
                          {x}
                        </p>
                      ))}
                    </div>
                  </div>
                  <div className="tm-info">
                    <h3 className="tm-name">{item.name}</h3>
                    {d && <p className="tm-role">{d}</p>}
                    <div className="tm-badges">
                      {u.map((item2, index2) => (
                        <span key={index2} className="tm-badge">
                          {item2}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
