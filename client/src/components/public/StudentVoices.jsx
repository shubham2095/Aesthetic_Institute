import { API_URL } from '@/config';
import { Check, Quote, Star } from 'lucide-react';
import { Link } from 'react-router';
import { resolveJournalImage } from '@/components/public/home/JournalSection.jsx';
import { useEffect, useState } from 'react';
import { siteText } from '@/context/content.js';
export const StudentVoices = () => {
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
    <section className="relative pt-10 pb-16 md:pt-12 md:pb-16 bg-linear-to-b from-white via-[#fff9fb] to-[var(--theme-surface)] px-6 md:px-12 border-t border-[var(--theme-border)] overflow-hidden">
      <div className="pointer-events-none absolute -top-8 left-0 h-64 w-64 rounded-full bg-[var(--theme-primary)]/8 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
      <div className="pointer-events-none absolute left-8 bottom-24 opacity-20 animate-pulse">
        <svg className="h-24 w-24 text-[var(--theme-primary)]/18" viewBox="0 0 120 120" fill="none">
          <path
            d="M60 98c-20-12-34-24-34-43 0-11 8-19 18-19 7 0 12 4 16 10 4-6 9-10 16-10 10 0 18 8 18 19 0 19-14 31-34 43Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="pointer-events-none absolute right-10 top-28 opacity-15 animate-pulse">
        <svg className="h-20 w-20 text-[var(--theme-primary-soft)]/18" viewBox="0 0 120 120" fill="none">
          <path
            d="M60 98c-20-12-34-24-34-43 0-11 8-19 18-19 7 0 12 4 16 10 4-6 9-10 16-10 10 0 18 8 18 19 0 19-14 31-34 43Z"
            fill="currentColor"
          />
        </svg>
      </div>
      <div className="max-w-8xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-8">
          <div className="text-center md:text-left w-full md:w-auto">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--theme-border)] bg-white/90 px-4 py-2 shadow-[0_10px_24px_rgba(90,16,35,0.06)]">
              <span className="theme-section-note !tracking-[0.28em]">{siteText('shared/StudentVoices', 'student_voices')}</span>
            </div>
            <h2 className="theme-heading text-2xl md:text-4xl xl:text-5xl tracking-[-0.045em] leading-[0.98] uppercase">
              {siteText('shared/StudentVoices', 'student')}{' '}
              <span className="theme-heading-accent capitalize">{siteText('shared/StudentVoices', 'reflections')}</span>
            </h2>
          </div>
          <div className="text-center md:text-right w-full md:w-auto">
            <p className="text-[var(--theme-text)]/50 text-xs font-black tracking-[0.34em] uppercase mb-6">{siteText('shared/StudentVoices', 'hear_more_stories')}</p>
            <Link to="/testimonials">
              <button className="border border-[var(--theme-primary)] bg-[var(--theme-primary)] px-12 py-4 rounded-md text-[11px] font-black tracking-[0.3em] text-white hover:bg-[var(--theme-primary-dark)] hover:border-[var(--theme-primary-dark)] transition-all uppercase shadow-[0_12px_28px_rgba(90,16,35,0.2)]">{siteText('shared/StudentVoices', 'view_more')}</button>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 3).map((item) => (
            <div
              key={item._id}
              className="group flex flex-col rounded-[28px] border border-[var(--theme-border)] bg-white p-8 shadow-[0_18px_44px_rgba(25,7,13,0.08)] transition-all duration-700 hover:-translate-y-2 hover:border-[var(--theme-primary-soft)] hover:shadow-[0_30px_70px_rgba(25,7,13,0.14)]"
            >
              <div className="mb-6 flex items-start justify-between">
                <div className="flex gap-0.5 text-[var(--theme-primary)]">
                  {[...Array(5)].map((item2, index) => (
                    <Star key={index} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <Quote className="h-9 w-9 text-[var(--theme-primary)]/15" />
              </div>
              <p className="mb-8 flex-1 text-[1rem] font-medium italic leading-7 tracking-tight text-[var(--theme-text)]">
                "{item.content}"
              </p>
              <div className="mb-6 h-px w-full bg-[var(--theme-border)]" />
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <img loading="lazy" decoding="async"
                    src={resolveJournalImage(item.image)}
                    alt={item.name}
                    className="h-14 w-14 rounded-full border border-[var(--theme-border)] object-cover"
                  />
                  {item.isVerified && (
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--theme-primary)] text-white ring-2 ring-white">
                      <Check size={12} strokeWidth={3} />
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="text-[1.1rem] font-bold tracking-[-0.02em] text-[var(--theme-text)]">{item.name}</h4>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.22em] text-[var(--theme-primary)]">
                    {item.designation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
