import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { siteText } from '@/context/content.js';
export const BlogFaqs = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);
  return !faqs || faqs.length === 0 ? null : (
    <div className="mt-24 md:mt-32">
      <div className="flex items-center gap-4 mb-12">
        <div className="h-px w-12 bg-(--theme-primary)" />
        <h2 className="theme-heading text-4xl md:text-5xl uppercase tracking-tight">
          {siteText('blog/BlogFaqs', 'clinical')}{' '}
          <span className="theme-heading-accent lowercase">{siteText('blog/BlogFaqs', 'faqs')}</span>
        </h2>
      </div>
      <div className="space-y-4">
        {faqs.map((item, index) => (
          <div
            key={item._id}
            className={`group rounded-4xl border transition-all duration-500 overflow-hidden ${openIndex === index ? 'bg-white border-(--theme-primary) shadow-[0_20px_50px_rgba(90,16,35,0.08)]' : 'bg-(--theme-surface)/30 border-(--theme-border)/50 hover:border-(--theme-primary)/30'}`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full px-8 py-7 md:px-10 md:py-8 flex items-center justify-between text-left"
            >
              <span
                className={`text-lg md:text-xl font-bold tracking-tight transition-colors ${openIndex === index ? 'text-(--theme-primary)' : 'text-(--theme-text)'}`}
              >
                {item.question}
              </span>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${openIndex === index ? 'bg-(--theme-primary) text-white rotate-180' : 'bg-(--theme-surface) text-(--theme-primary)'}`}
              >
                {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
              </div>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{
                    height: 0,
                    opacity: 0,
                  }}
                  animate={{
                    height: 'auto',
                    opacity: 1,
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: 'easeInOut',
                  }}
                >
                  <div className="px-8 pb-8 md:px-10 md:pb-10 pt-0 text-(--theme-brown-soft) text-lg leading-relaxed md:max-w-3xl">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};
