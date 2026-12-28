import { API_URL, ASSET_URL } from '@/config';
import { ArrowRight, BookOpen, Microscope, Sparkles, Stethoscope } from 'lucide-react';
import { JournalCard } from '@/components/public/home/JournalSection.jsx';
import { PageHero } from '@/components/public/PageHero.jsx';
import { useEffect, useState } from 'react';
import { siteText, withExtras } from '@/context/content.js';
export const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  useEffect(() => {
    (async () => {
      try {
        const l = API_URL;
        const data = await (await fetch(`${l}/blogs`)).json();
        if (data.data) {
          const u = ASSET_URL;
          const p = data.data.map((item) => ({
            id: item._id,
            title: item.title,
            category: item.category || siteText('pages/Blogs', 'clinical_insights'),
            date: item.createdAt
              ? new Date(item.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: '2-digit',
                })
              : new Date().toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: '2-digit',
                }),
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
                : '/uploads/stock/photo-1512290923902-8a9f81dc236c-800.jpg',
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
    <section className="py-16 bg-(--theme-bg) relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('/uploads/patterns/cream-pixels.png')] opacity-20 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-(--theme-primary)/5 rounded-full blur-[100px]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <Sparkles size={18} className="text-(--theme-primary)" />
              <span className="text-(--theme-primary) font-bold text-[10px] tracking-[0.4em] uppercase">
                {siteText('pages/Blogs', 'knowledge_insights')}
              </span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extralight text-(--theme-text) tracking-tight leading-tight">
              {siteText('pages/Blogs', 'aesthetic')}{' '}
              <span className="font-serif italic text-(--theme-primary-soft) text-5xl md:text-7xl">{siteText('pages/Blogs', 'journal')}</span>
            </h2>
          </div>
          <div className="pb-2">
            <button className="group flex items-center gap-3 text-(--theme-primary) font-black text-[11px] tracking-[0.25em] uppercase border-b-2 border-(--theme-border) pb-2 hover:border-(--theme-primary) transition-all">{siteText('pages/Blogs', 'explore_all_articles')}<ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {blogs.slice(0, 3).map((item, index) => (
            <div
              key={item.id}
              className={`${index === 1 ? 'lg:translate-y-12' : ''} transition-transform duration-700`}
            >
              <JournalCard post={item} />
            </div>
          ))}
        </div>
        <div className="mt-32 w-full flex items-center gap-4 opacity-20">
          <div className="h-px grow bg-(--theme-primary)" />
          <span className="font-serif italic text-(--theme-primary) text-xl">{siteText('pages/Blogs', 'aii')}</span>
          <div className="h-px grow bg-(--theme-primary)" />
        </div>
      </div>
    </section>
  );
};
export const BLOG_HIGHLIGHTS = withExtras(siteText('pages/Blogs', 'BLOG_HIGHLIGHTS'), [{ icon: <BookOpen size={18} /> }, { icon: <Microscope size={18} /> }, { icon: <Stethoscope size={18} /> }]);
export const BlogsPage = () => (
  <div className="bg-(--theme-bg) overflow-x-hidden w-full">
    <PageHero
      eyebrow={siteText('pages/Blogs', 'blogs')}
      title={siteText('pages/Blogs', 'clinical')}
      accent="Stories"
      description={siteText('pages/Blogs', 'stay_informed_with_expert_articles')}
      highlights={BLOG_HIGHLIGHTS}
    />
    <BlogList />
  </div>
);
