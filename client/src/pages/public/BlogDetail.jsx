import { API_URL, ASSET_URL } from '@/config';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BlogArticle } from '@/components/public/blog/BlogArticle.jsx';
import { BlogAuthor } from '@/components/public/blog/BlogAuthor.jsx';
import { BlogCta } from '@/components/public/blog/BlogCta.jsx';
import { BlogFaqs } from '@/components/public/blog/BlogFaqs.jsx';
import { BlogSidebar } from '@/components/public/blog/BlogSidebar.jsx';
import { Link, useParams } from 'react-router';
import { Ornament } from '@/components/public/blog/Ornament.jsx';
import { useEffect, useRef, useState } from 'react';
import { siteText } from '@/context/content.js';
export const BlogDetailPage = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const ref = useRef(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    const h = `viewed_blog_${slug}`;
    const x = sessionStorage.getItem(h);
    (async () => {
      try {
        setIsLoading(true);
        const v = API_URL;
        if (!x && !ref.current) {
          ref.current = true;
          try {
            await fetch(`${v}/blogs/${slug}/view`, {
              method: 'PATCH',
            });
            sessionStorage.setItem(h, 'true');
          } catch (error) {
            console.error('Error incrementing view count:', error);
          }
        }
        const response = await fetch(`${v}/blogs/${slug}`);
        if (!response.ok) throw new Error(`Server returned ${response.status}: ${response.statusText}`);
        const j = (await response.json()).data;
        if (j) {
          const C = Array.isArray(j) ? (j.length > 0 ? j[0] : null) : j;
          if (!C) {
            setErrorMessage('Clinical journal entry not found.');
            return;
          }
          const T = ASSET_URL;
          setBlog({
            ...C,
            image: C.image
              ? C.image.startsWith('http')
                ? C.image
                : `${T}${C.image}`
              : '/uploads/stock/photo-1579684385127-1ef15d508118-2016.jpg',
            date:
              C.publishedDate || C.createdAt
                ? new Date(C.publishedDate || C.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: '2-digit',
                  })
                : siteText('pages/BlogDetail', 'recently_published'),
          });
        } else setErrorMessage('Clinical journal entry not found.');
      } catch (error) {
        console.error('Error fetching blog:', error);
        setErrorMessage(`Fetch Error: ${error.message}`);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [slug]);
  return isLoading ? (
    <div className="min-h-screen bg-(--theme-bg) flex items-center justify-center">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-(--theme-primary)/10 border-t-(--theme-primary) rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-(--theme-primary) rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  ) : errorMessage || !blog ? (
    <div className="min-h-screen bg-(--theme-bg) pt-32 px-6 flex flex-col items-center justify-center text-center">
      <div className="max-w-md p-12 bg-white rounded-[40px] shadow-2xl border border-(--theme-border)">
        <h2 className="theme-heading text-3xl mb-6">{siteText('pages/BlogDetail', 'entry_not_located')}</h2>
        <p className="text-(--theme-brown-soft) mb-10">
          {errorMessage || siteText('pages/BlogDetail', 'the_clinical_journal_you_re')}
        </p>
        <Link
          to="/blogs"
          className="inline-flex items-center gap-3 bg-(--theme-primary) text-white px-8 py-4 rounded-full font-black text-xs tracking-widest hover:bg-(--theme-primary-dark) transition-all shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />{siteText('pages/BlogDetail', 'back_to_clinical_journal')}</Link>
      </div>
    </div>
  ) : (
    <main className="bg-(--theme-bg) w-full overflow-hidden">
      <BlogSidebar blog={blog} />
      <section className="relative py-24 md:py-30 bg-(--theme-bg)">
        <div className="max-w-8xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
            <div className="lg:col-span-1 hidden lg:block">
              <div className="sticky top-40 flex flex-col gap-10 items-center">
                <div className="flex flex-col gap-6 text-(--theme-primary)/30" />
                <div className="h-40 w-px bg-linear-to-b from-(--theme-border) to-transparent" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <BlogArticle blog={blog} />
              <BlogFaqs faqs={blog.faqs} />
            </div>
            <div className="lg:col-span-4 space-y-16">
              <BlogAuthor author={blog.author} />
              <BlogCta />
              <Ornament />
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-(--theme-surface)/50 border-t border-(--theme-border)">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="theme-section-note mb-6">{siteText('pages/BlogDetail', 'continue_reading')}</p>
          <h2 className="theme-heading text-4xl md:text-5xl lg:text-6xl mb-12">
            {siteText('pages/BlogDetail', 'discover_more')}{' '}
            <span className="theme-heading-accent">{siteText('pages/BlogDetail', 'knowledge')}</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/blogs"
              className="group flex items-center gap-4 text-(--theme-primary) font-black text-xs tracking-[0.3em] uppercase border-b-2 border-(--theme-primary)/20 pb-2 hover:border-(--theme-primary) transition-all"
            >{siteText('pages/BlogDetail', 'complete_archive')}<ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
      <div className="fixed top-1/4 -right-20 pointer-events-none opacity-[0.03] z-0 hover:opacity-[0.06] transition-opacity">
        <svg viewBox="0 0 200 200" className="h-160 w-160 rotate-45 text-(--theme-primary)">
          <path
            d="M100 20c20 40-10 60-30 70 50 0 70 40 70 80 0 40-40 70-80 70 30-20 60-40 30-80-30 40-60 60-80 70 40 0 80-30 80-80 0-40 30-70 80-70-30-20-60-40-30-80z"
            fill="currentColor"
          />
        </svg>
      </div>
    </main>
  );
};
