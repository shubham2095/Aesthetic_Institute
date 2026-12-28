import { Calendar, Eye, User } from 'lucide-react';
import { blogFade } from '@/components/public/blog/motion.js';
import { motion } from 'motion/react';
import { siteText } from '@/context/content.js';
export const BlogSidebar = ({ blog }) => (
  <section className="relative w-full h-auto lg:h-[80vh]">
    <div className="flex flex-col lg:block w-full h-full bg-white lg:bg-transparent">
      <div
        className="relative w-full h-[45vh] sm:h-[50vh] lg:h-full lg:absolute lg:inset-0 bg-cover bg-center transition-transform duration-1000 lg:scale-105 shrink-0"
        style={{
          backgroundImage: `url(${blog.image})`,
        }}
      >
        <div className="absolute inset-0 bg-black/10 lg:bg-black/35 lg:backdrop-blur-[2px]" />
        <div className="absolute inset-0 hidden lg:block bg-linear-to-t from-(--theme-text) via-(--theme-text)/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-white to-transparent lg:hidden" />
      </div>
      <div className="relative z-10 flex h-full flex-1 flex-col justify-end px-5 py-10 sm:px-12 lg:px-20 max-w-7xl mx-auto bg-white lg:bg-transparent -mt-10 lg:mt-0 lg:pb-24 w-full">
        <motion.div initial="hidden" animate="visible" variants={blogFade} className="max-w-4xl w-full">
          <div className="flex flex-wrap items-center gap-4 mb-6 md:mb-8">
            <span className="bg-[var(--theme-primary)]/10 text-[var(--theme-primary)] lg:bg-(--theme-primary) lg:text-white px-6 py-2 rounded-full text-[10px] font-black tracking-[0.3em] uppercase shadow-none lg:shadow-2xl border border-[var(--theme-primary)]/20 lg:border-transparent">
              {blog.category}
            </span>
            <div className="h-px w-8 md:w-12 bg-black/20 lg:bg-white/30" />
            <span className="text-gray-500 lg:text-white/80 text-[11px] font-bold tracking-widest uppercase flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[var(--theme-primary)] lg:text-white" />
              {blog.date}
            </span>
          </div>
          <h1 className="text-3xl md:text-6xl lg:text-8xl font-bold text-gray-900 lg:text-white leading-[1.0] lg:leading-[0.9] tracking-tight mb-8 drop-shadow-none lg:drop-shadow-2xl">
            {blog.title.split(':').map((item, index) => (
              <span key={index} className="block">
                {index === 1 ? (
                  <span className="theme-heading-accent text-[var(--theme-primary)] lg:text-white italic font-serif lowercase block mt-1 lg:mt-2">
                    {item.trim()}
                  </span>
                ) : (
                  item
                )}
              </span>
            ))}
          </h1>
          <div className="flex flex-col sm:flex-row flex-wrap sm:items-center gap-6 sm:gap-8 border-t border-black/10 lg:border-white/10 pt-8 lg:pt-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border-2 border-[var(--theme-primary)]/20 lg:border-white/30 p-1">
                <div className="w-full h-full rounded-full bg-[var(--theme-primary)]/10 lg:bg-white/20 flex items-center justify-center overflow-hidden">
                  <User className="w-6 h-6 text-[var(--theme-primary)] lg:text-white/60" />
                </div>
              </div>
              <div>
                <p className="text-gray-500 lg:text-white/40 text-[9px] font-black uppercase tracking-widest">{siteText('blog/BlogSidebar', 'authored_by')}</p>
                <p className="text-gray-900 lg:text-white text-sm font-bold tracking-wide">
                  {blog.author || siteText('blog/BlogSidebar', 'aii_clinical_team')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[var(--theme-primary)]/10 lg:bg-white/10 flex items-center justify-center">
                <Eye className="w-5 h-5 text-[var(--theme-primary)] lg:text-white/60" />
              </div>
              <div>
                <p className="text-gray-500 lg:text-white/40 text-[9px] font-black uppercase tracking-widest">{siteText('blog/BlogSidebar', 'total_views')}</p>
                <p className="text-gray-900 lg:text-white text-sm font-bold tracking-wide">{blog.views || '1.2k'}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
