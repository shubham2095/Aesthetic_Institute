import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { whatsappLink } from '@/components/public/mastership/content.jsx';
import { siteText } from '@/context/content.js';
export const ChatBanner = () => (
  <section className="relative z-10 px-6 pb-6 md:px-16">
    <div className="mx-auto max-w-7xl relative overflow-hidden rounded-[32px] md:rounded-[48px] border border-(--theme-primary)/15 bg-linear-to-br from-(--theme-text) to-[#1a0a0e] p-8 sm:p-12 md:p-16 shadow-[0_45px_120px_rgba(90,16,35,0.18)]">
      <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-(--theme-primary)/15 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-emerald-500/10 blur-[100px]" />
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 text-center lg:text-left">
        <div className="max-w-xl mx-auto lg:mx-0">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
            <MessageCircle size={14} className="text-emerald-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.35em] text-white/70">{siteText('contact/ChatBanner', 'explore_more')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white leading-tight">
            {siteText('contact/ChatBanner', 'prefer_an')}{' '}
            <span className="font-serif italic text-[#e6b3c3]">{siteText('contact/ChatBanner', 'instant_chat')}</span>
          </h2>
          <p className="mt-5 text-base md:text-lg text-white/60 font-light leading-relaxed max-w-md mx-auto lg:mx-0">{siteText('contact/ChatBanner', 'skip_the_form_connect_with')}</p>
        </div>
        <div className="shrink-0 flex justify-center lg:justify-end">
          <a
            href={whatsappLink("Hi! I'd like to know more about your courses.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 rounded-full bg-emerald-500 px-10 sm:px-12 py-5 sm:py-6 text-xs sm:text-sm font-black uppercase tracking-[0.25em] text-white shadow-[0_20px_48px_rgba(16,185,129,0.35)] transition-all hover:bg-emerald-400 hover:-translate-y-1.5 active:scale-95"
          >
            <MessageCircle size={20} />{siteText('contact/ChatBanner', 'chat_on_whatsapp')}<ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
);
