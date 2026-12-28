import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
export const BlogArticle = ({ blog }) => (
  <motion.div
    initial={{
      opacity: 0,
      y: 20,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{
      once: true,
    }}
    transition={{
      duration: 0.8,
    }}
  >
    <div className="relative mb-16 p-8 md:p-12 rounded-[48px] bg-(--theme-surface)/50 border border-(--theme-border)/50 overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-10">
        <Sparkles className="w-20 h-20 text-(--theme-primary)" />
      </div>
      <p className="text-xl md:text-2xl font-medium text-(--theme-text) leading-relaxed italic relative z-10 font-serif lowercase">
        "{blog.description}"
      </p>
    </div>
    <div
      className={`prose prose-xl prose-stone max-w-none 
          prose-headings:theme-heading prose-headings:font-bold prose-headings:mb-8 prose-headings:tracking-tight
          prose-h1:text-5xl md:prose-h1:text-6xl prose-h1:mb-12
          prose-h2:text-4xl md:prose-h2:text-5xl prose-h2:mt-16
          prose-h3:text-3xl md:prose-h3:text-4xl prose-h3:mt-12
          prose-p:text-lg md:prose-p:text-xl prose-p:text-(--theme-brown-soft) prose-p:leading-relaxed prose-p:mb-8
          prose-strong:text-(--theme-text) prose-strong:font-black
          prose-ul:my-10 prose-ul:list-none prose-ul:pl-0
          prose-li:relative prose-li:pl-10 prose-li:mb-6 prose-li:text-lg md:prose-li:text-xl prose-li:text-(--theme-brown-soft)
          prose-li:before:content-[''] prose-li:before:absolute prose-li:before:left-0 prose-li:before:top-3 
          prose-li:before:w-2.5 prose-li:before:h-2.5 prose-li:before:bg-(--theme-primary) prose-li:before:rounded-full
        `}
      dangerouslySetInnerHTML={{
        __html: blog.content,
      }}
    />
    {blog.keywords && (
      <div className="mt-20 flex flex-wrap gap-3">
        {blog.keywords.split(',').map((item, index) => (
          <span
            key={index}
            className="px-5 py-2.5 bg-(--theme-surface) text-(--theme-primary) rounded-full text-[10px] font-black tracking-widest uppercase border border-(--theme-border)/50 hover:bg-(--theme-primary) hover:text-white transition-all cursor-default"
          >
            {'# '}
            {item.trim()}
          </span>
        ))}
      </div>
    )}
  </motion.div>
);
