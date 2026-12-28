import { ChevronRight, User } from 'lucide-react';
import { Link } from 'react-router';
import { siteText } from '@/context/content.js';
export const BlogAuthor = ({ author }) => (
  <div className="p-10 rounded-[48px] bg-linear-to-br from-(--theme-surface) to-white border border-(--theme-border) relative overflow-hidden group">
    <div className="absolute top-0 right-0 w-32 h-32 bg-(--theme-primary)/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-(--theme-primary)/10 transition-colors" />
    <h4 className="theme-heading text-xl mb-8 flex items-center gap-3">
      <User className="w-5 h-5 text-(--theme-primary)" />{siteText('blog/BlogAuthor', 'clinical_expertise')}</h4>
    <div className="flex items-center gap-6 mb-8">
      <div className="w-20 h-20 rounded-3xl bg-(--theme-primary) flex items-center justify-center text-white text-2xl font-serif italic shadow-xl">
        {author?.[0] || 'A'}
      </div>
      <div>
        <p className="text-xl font-bold tracking-tight text-(--theme-text)">{author || 'Admin'}</p>
        <p className="text-sm font-medium text-(--theme-primary) tracking-widest uppercase mt-1">{siteText('blog/BlogAuthor', 'certified_practitioner')}</p>
      </div>
    </div>
    <p className="text-(--theme-brown-soft) text-sm leading-relaxed mb-8">{siteText('blog/BlogAuthor', 'insight_derived_from_advanced_clinical')}</p>
    <div className="p-1 rounded-full bg-white/50 border border-(--theme-border) flex items-center pr-1">
      <Link to="/about" className="grow pl-6 text-[10px] font-black tracking-widest uppercase text-(--theme-text)">{siteText('blog/BlogAuthor', 'meet_the_team')}</Link>
      <div className="w-10 h-10 rounded-full bg-(--theme-primary) flex items-center justify-center text-white">
        <ChevronRight size={18} />
      </div>
    </div>
  </div>
);
