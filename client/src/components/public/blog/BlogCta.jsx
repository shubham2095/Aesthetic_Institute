import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { siteText } from '@/context/content.js';
export const BlogCta = () => (
  <div className="p-10 rounded-[48px] bg-(--theme-primary) text-white relative overflow-hidden">
    <div className="absolute top-0 right-0 p-8 opacity-20">
      <Sparkles className="w-24 h-24" />
    </div>
    <h4 className="text-2xl font-bold leading-tight mb-6 relative z-10">{siteText('blog/BlogCta', 'start_your_professional_journey_today')}</h4>
    <p className="text-white/70 text-base leading-relaxed mb-10 relative z-10">{siteText('blog/BlogCta', 'master_the_technologies_discussed_in')}</p>
    <Link
      to="/courses"
      className="bg-white text-(--theme-primary) px-10 py-5 rounded-full font-black text-xs tracking-[0.2em] uppercase hover:bg-(--theme-surface) transition-all inline-flex items-center gap-3 shadow-2xl relative z-10"
    >{siteText('blog/BlogCta', 'explore_courses')}<ArrowRight size={16} />
    </Link>
  </div>
);
