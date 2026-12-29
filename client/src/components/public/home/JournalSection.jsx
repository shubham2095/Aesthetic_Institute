import { API_URL, ASSET_URL } from '@/config';
import { Link } from 'react-router';
import { useEffect, useState } from 'react';
import { siteText } from '@/context/content.js';
export const JournalCard = ({ post }) => (
  <div className="group bg-white flex flex-col h-full transition-all duration-500 hover:-rotate-1 hover:shadow-[0_28px_70px_rgba(25,7,13,0.14)] rounded-[18px] overflow-hidden border border-(--theme-border) relative">
    <div className="w-full relative h-52 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-t from-(--theme-text)/40 via-(--theme-text)/5 to-transparent group-hover:opacity-0 transition-opacity duration-500 z-10 pointer-events-none" />
      <img loading="lazy" decoding="async"
        src={post.image}
        alt={post.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute top-4 left-4 z-20">
        <span className="bg-white/95 backdrop-blur-md px-3 py-1 text-[9px] font-black text-(--theme-primary-dark) tracking-[0.25em] uppercase rounded-full shadow-lg">
          {post.category}
        </span>
      </div>
    </div>
    <div className="p-6 md:p-7 flex flex-col grow w-full bg-white">
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-3.5 h-3.5 text-(--theme-primary)" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <span className="text-[10px] font-bold text-(--theme-primary) tracking-widest uppercase">{post.date}</span>
      </div>
      <Link to={`/blogs/${post.slug}`}>
        <h3 className="text-[1.45rem] md:text-[1.7rem] font-bold leading-snug mb-3 tracking-[-0.03em] text-(--theme-text) group-hover:text-(--theme-primary-dark) transition-colors line-clamp-2">
          {post.title}
        </h3>
      </Link>
      <div className="h-px w-10 bg-(--theme-border) group-hover:w-full group-hover:bg-(--theme-primary) transition-all duration-700 mb-5" />
      <p className="text-[1.08rem] md:text-[1.18rem] font-medium leading-8 text-(--theme-brown-soft) mb-6 grow line-clamp-3">
        {post.excerpt}
      </p>
      <Link
        to={`/blogs/${post.slug}`}
        className="mt-auto w-full flex items-center justify-between pt-5 border-t border-dashed border-(--theme-border)/70 group/btn cursor-pointer"
      >
        <span className="text-[14px] font-black text-(--theme-text) tracking-[0.18em] uppercase transition-colors group-hover:text-(--theme-primary)">{siteText('home/JournalSection', 'read_article')}</span>
        <div className="w-10 h-10 rounded-full bg-(--theme-surface-soft) border border-(--theme-border)/60 flex items-center justify-center transition-all duration-300 group-hover:bg-(--theme-primary) group-hover:border-(--theme-primary) text-(--theme-brown) group-hover:text-white group-hover:shadow-lg group-hover:shadow-[rgba(90,16,35,0.25)]">
          <svg
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </Link>
    </div>
  </div>
);
export const JournalSection = () => {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const data = await (await fetch(`${API_URL}/blogs`)).json();
        if (data.data) {
          const u = ASSET_URL;
          const p = data.data.map((item) => ({
            id: item._id,
            title: item.title,
            category: item.category || siteText('home/JournalSection', 'industry_news'),
            date: item.createdAt
              ? new Date(item.createdAt)
                  .toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: '2-digit',
                  })
                  .toUpperCase()
              : new Date()
                  .toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: '2-digit',
                  })
                  .toUpperCase(),
            excerpt:
              item.description ||
              (item.content
                ? item.content.length > 120
                  ? item.content.replace(/<[^>]*>/g, '').substring(0, 120) + '...'
                  : item.content.replace(/<[^>]*>/g, '')
                : ''),
            image: item.image
              ? item.image.startsWith('http')
                ? item.image
                : `${u}${item.image}`
              : item.images?.[0]
                ? item.images[0].startsWith('http')
                  ? item.images[0]
                  : `${u}${item.images[0]}`
                : '/uploads/stock/photo-1579684385127-1ef15d508118-2016.jpg',
            slug: item.slug,
          }));
          setBlogs(p);
        }
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    })();
  }, []);
  return (
    <section className="relative py-20 md:py-24 bg-linear-to-b from-white via-[#fff9fb] to-[var(--theme-surface)] px-6 md:px-6 border-t-2 border-[var(--theme-text)] overflow-hidden">
      <style>{`
        @keyframes blogBgFloatOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -16px, 0) scale(1.06); }
        }
        @keyframes blogBgFloatTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-18px, 16px, 0) scale(1.05); }
        }
        .blog-bg-one { animation: blogBgFloatOne 11s ease-in-out infinite; }
        .blog-bg-two { animation: blogBgFloatTwo 13s ease-in-out infinite; }
        .blog-leaf-one { animation: blogBgFloatOne 9s ease-in-out infinite; }
        .blog-leaf-two { animation: blogBgFloatTwo 11s ease-in-out infinite; }
      `}</style>
      <div className="blog-bg-one pointer-events-none absolute -top-10 right-0 h-72 w-72 rounded-full bg-[var(--theme-primary)]/10 blur-3xl" />
      <div className="blog-bg-two pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
      <div className="blog-leaf-one pointer-events-none absolute left-10 top-32 opacity-20">
        <svg className="h-24 w-24 text-[var(--theme-primary)]/20" viewBox="0 0 120 120" fill="none">
          <path d="M92 24C54 24 30 48 28 92c44-2 68-26 64-68Z" fill="currentColor" />
          <path d="M36 84c12-16 24-28 40-40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="blog-leaf-two pointer-events-none absolute right-14 bottom-20 opacity-20">
        <svg className="h-28 w-28 text-[var(--theme-primary-soft)]/20" viewBox="0 0 120 120" fill="none">
          <path d="M92 24C54 24 30 48 28 92c44-2 68-26 64-68Z" fill="currentColor" />
          <path d="M36 84c12-16 24-28 40-40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
      <div className="max-w-8xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0 w-full md:w-auto">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
              <span className="theme-section-note !tracking-[0.28em]">{siteText('home/JournalSection', 'latest_insights')}</span>
            </div>
            <h2 className="theme-heading text-2xl md:text-4xl xl:text-5xl tracking-[-0.045em] mb-6 wrap-break-word leading-[0.98]">
              {siteText('home/JournalSection', 'our')}{' '}
              <span className="theme-heading-accent capitalize">{siteText('home/JournalSection', 'clinical_journal')}</span>
            </h2>
          </div>
          <div className="md:text-right">
            <p className="text-[var(--theme-text)]/50 text-xs font-black tracking-[0.34em] uppercase mb-6">{siteText('home/JournalSection', 'explore_the_archive')}</p>
            <a href="/blogs">
              <button className="border border-[var(--theme-primary)] bg-[var(--theme-primary)] px-12 py-4 rounded-md text-[11px] font-black tracking-[0.3em] text-white hover:bg-[var(--theme-primary-dark)] hover:border-[var(--theme-primary-dark)] transition-all uppercase shadow-[0_12px_28px_rgba(90,16,35,0.2)]">{siteText('home/JournalSection', 'browse_all_articles')}</button>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogs.slice(0, 4).map((item) => (
            <JournalCard key={item.id} post={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
export const resolveJournalImage = (e) => {
  if (!e || typeof e != 'string') return '';
  const r = e.trim();
  return r ? (r.startsWith('http') ? r : `${ASSET_URL}${r.startsWith('/') ? '' : '/'}${r}`) : '';
};
