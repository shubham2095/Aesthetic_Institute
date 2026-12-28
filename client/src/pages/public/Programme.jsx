import { Audience } from '@/components/public/programme/Audience.jsx';
import { ContactBlock } from '@/components/public/programme/ContactBlock.jsx';
import { EnquireBanner } from '@/components/public/programme/EnquireBanner.jsx';
import { Highlights } from '@/components/public/programme/Highlights.jsx';
import { OtherProgrammes } from '@/components/public/programme/OtherProgrammes.jsx';
import { Perks } from '@/components/public/programme/Perks.jsx';
import { ProgrammeCurriculum } from '@/components/public/programme/Curriculum.jsx';
import { ProgrammeFooter } from '@/components/public/programme/ProgrammeFooter.jsx';
import { ProgrammeHero } from '@/components/public/programme/ProgrammeHero.jsx';
import { ProgrammeTopBar } from '@/components/public/programme/TopBar.jsx';
import { Reasons } from '@/components/public/programme/Reasons.jsx';
import { courseSchema, swapMeta } from '@/utils/meta.js';
import { findProgramme } from '@/data/programmes.js';
import { useEffect } from 'react';
export const ProgrammePage = ({ programmeId }) => {
  const r = findProgramme(programmeId);
  if (
    (useEffect(() => {
      if (!r) return;
      const l = document.title;
      document.title = r.seoTitle;
      const c = typeof window < 'u' ? window.location.origin : '';
      const d = `${c}${r.slug}`;
      const u = `${c}${r.image}`;
      const p = [
        ['description', swapMeta('description', r.seoDescription)],
        ['og:title', swapMeta('og:title', r.seoTitle, true), true],
        ['og:description', swapMeta('og:description', r.seoDescription, true), true],
        ['og:type', swapMeta('og:type', 'website', true), true],
        ['og:url', swapMeta('og:url', d, true), true],
        ['og:image', swapMeta('og:image', u, true), true],
        ['twitter:card', swapMeta('twitter:card', 'summary_large_image')],
        ['twitter:title', swapMeta('twitter:title', r.seoTitle)],
        ['twitter:description', swapMeta('twitter:description', r.seoDescription)],
        ['twitter:image', swapMeta('twitter:image', u)],
      ];
      return () => {
        document.title = l;
        p.forEach(([h, x, g]) => {
          if (typeof x == 'string') {
            swapMeta(h, x, !!g);
          }
        });
      };
    }, [r]),
    useEffect(() => {
      const l = Array.from(document.querySelectorAll('.m26-reveal'));
      if (!l.length || !('IntersectionObserver' in window)) return;
      const c = new IntersectionObserver(
        (d) => {
          d.forEach((item) => {
            if (item.isIntersecting) {
              item.target.classList.add('m26-in');
              c.unobserve(item.target);
            }
          });
        },
        {
          rootMargin: '0px 0px -8% 0px',
          threshold: 0.08,
        },
      );
      l.forEach((item) => c.observe(item));
      return () => c.disconnect();
    }, [r]),
    !r)
  )
    return null;
  const i = typeof window < 'u' ? window.location.origin : '';
  return (
    <div
      className="m26-page w-full overflow-x-clip bg-[var(--theme-bg)] text-[var(--theme-text)]"
      style={{
        '--gold': '#a9803a',
        '--gold-soft': '#d9bb7c',
        '--gold-wash': '#f6efe1',
        '--ink': '#2a0810',
      }}
    >
      <style>{`
        .m26-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        @keyframes m26RiseIn {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: none; }
        }
        .m26-reveal.m26-in { animation: m26RiseIn 0.7s ease both; }
        @media (prefers-reduced-motion: reduce) {
          .m26-page *, .m26-page *::before, .m26-page *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseSchema(r, `${i}${r.slug}`)),
        }}
      />
      <ProgrammeTopBar programme={r} />
      <main>
        <ProgrammeHero programme={r} />
        <Perks />
        <Highlights programme={r} />
        <ProgrammeCurriculum programme={r} />
        <Reasons />
        <Audience />
        <EnquireBanner programme={r} />
        <ContactBlock programme={r} />
        <OtherProgrammes programme={r} />
      </main>
      <ProgrammeFooter />
    </div>
  );
};
