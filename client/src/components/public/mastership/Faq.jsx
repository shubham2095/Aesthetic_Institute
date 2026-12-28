import { MessageCircle, Minus, Plus, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { siteText } from '@/context/content.js';
export const MastershipFaq = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const i = siteText('mastership/Faq', 'i');
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      <style>{`
        @keyframes faqBgOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -14px, 0) scale(1.06); }
        }
        @keyframes faqBgTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-16px, 14px, 0) scale(1.05); }
        }
        .faq-bg-one { animation: faqBgOne 12s ease-in-out infinite; }
        .faq-bg-two { animation: faqBgTwo 14s ease-in-out infinite; }
      `}</style>
      <div className="faq-bg-one pointer-events-none absolute -left-16 top-12 h-72 w-72 rounded-full bg-[var(--theme-primary)]/7 blur-3xl" />
      <div className="faq-bg-two pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[var(--theme-primary-soft)]/10 blur-3xl" />
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-40 h-fit">
            <div className="space-y-4 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-3 text-[var(--theme-primary)]">
                <Sparkles size={16} />
                <span className="theme-section-note">{siteText('mastership/Faq', 'clarifications')}</span>
              </div>
              <h2 className="theme-heading text-5xl md:text-6xl">
                {siteText('mastership/Faq', 'frequently')}{' '}
                <br />
                <span className="theme-heading-accent">{siteText('mastership/Faq', 'asked_questions')}</span>
              </h2>
            </div>
            <p className="theme-subtext text-center lg:text-left">{siteText('mastership/Faq', 'find_answers_to_common_queries')}</p>
            <div className="p-8 bg-[var(--theme-surface)]/92 backdrop-blur-sm border border-[var(--theme-border)] rounded-[1.75rem] relative overflow-hidden group transition-all hover:shadow-[0_20px_50px_rgba(90,16,35,0.12)]">
              <div className="relative z-10 flex flex-col gap-4">
                <p className="text-[var(--theme-primary)] font-serif italic text-xl">{siteText('mastership/Faq', 'still_have_questions')}</p>
                <button className="flex items-center gap-3 text-[var(--theme-text)] font-bold text-xs tracking-widest uppercase group-hover:gap-5 transition-all">
                  <MessageCircle size={18} className="text-[var(--theme-primary)]" />
                  {siteText('mastership/Faq', 'chat_with_an_expert')}{' '}
                  <span className="text-[var(--theme-primary)]">→</span>
                </button>
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[var(--theme-primary-soft)]/15 rounded-full blur-2xl" />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            {i.map((item, index) => (
              <div
                key={index}
                className={`transition-all duration-500 rounded-[1.25rem] ${openIndex === index ? 'bg-[var(--theme-surface)] border-transparent shadow-[0_12px_30px_rgba(25,7,13,0.06)]' : 'bg-white border-b border-[var(--theme-border)]'}`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full py-7 px-6 flex items-center justify-between text-left group"
                >
                  <span
                    className={`text-lg transition-colors duration-500 ${openIndex === index ? 'text-[var(--theme-primary)] font-medium' : 'text-[var(--theme-text)] group-hover:text-[var(--theme-primary)]'}`}
                  >
                    {item.question}
                  </span>
                  <div
                    className={`p-2 rounded-full transition-all duration-500 ${openIndex === index ? 'bg-[var(--theme-primary)] text-white rotate-180' : 'bg-[var(--theme-surface)] text-[var(--theme-primary)]'}`}
                  >
                    {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <div className="px-6 pb-8 text-[var(--theme-brown-soft)] leading-relaxed text-sm md:text-base border-t border-[var(--theme-border)]/50 pt-4">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
