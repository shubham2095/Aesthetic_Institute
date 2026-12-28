import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  MicVocal,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { FacconLegacy } from '@/components/faccon/Legacy.jsx';
import {
  HERO_FALLBACK_IMAGE,
  HERO_IMAGES,
  HERO_INTERVAL,
  fadeUp,
  fadeUpSmall,
  popIn,
  stagger,
  viewport,
} from '@/components/faccon/motion.js';
import { Instagram } from '@/components/icons/brand';
import { Link } from 'react-router';
import { SectionTitle } from '@/components/faccon/SectionTitle.jsx';
import { Speakers } from '@/components/faccon/Speakers.jsx';
import {
  fetchConference,
  formatEventDate,
  formatEventDates,
  resolveShareImage,
  setMeta,
  submitFacconInquiry,
} from '@/lib/faccon.js';
import { useCallback, useEffect, useMemo, useState } from 'react';
export const FacconPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    title: '',
    category: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [conference, setConference] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const A = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const M = await fetchConference();
      setConference(M);
    } catch (error) {
      setConference(null);
      setLoadError(error?.message || 'Could not load conference details.');
    } finally {
      setIsLoading(false);
    }
  }, []);
  useEffect(() => {
    A();
  }, [A]);
  useEffect(() => {
    const M = conference?.faq?.length ?? 0;
    setOpenFaq(M === 0 ? -1 : (P) => (P >= 0 && P < M ? P : 0));
  }, [conference]);
  const E = useMemo(() => {
    const M = conference?.event_2027?.dates?.[0] || conference?.event_2026?.dates?.[0];
    return M ? new Date(`${M}T09:00:00`) : null;
  }, [conference]);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const M = setInterval(() => setNow(new Date()), 1e3);
    return () => clearInterval(M);
  }, []);
  const [heroIndex, setHeroIndex] = useState(0);
  useEffect(() => {
    const M = setInterval(() => setHeroIndex((P) => (P + 1) % HERO_IMAGES.length), HERO_INTERVAL);
    return () => clearInterval(M);
  }, []);
  const D = useMemo(() => {
    if (!E)
      return {
        d: 0,
        h: 0,
        m: 0,
        s: 0,
        ended: true,
      };
    const M = E - now;
    if (M <= 0)
      return {
        d: 0,
        h: 0,
        m: 0,
        s: 0,
        ended: true,
      };
    const P = Math.floor(M / 1e3);
    return {
      d: Math.floor(P / 86400),
      h: Math.floor((P % 86400) / 3600),
      m: Math.floor((P % 3600) / 60),
      s: P % 60,
      ended: false,
    };
  }, [E, now]);
  useEffect(() => {
    if (!conference?.conference) return;
    const M = conference.conference;
    const ee =
      [(conference.hero?.edition || `${M.short_name} 2027`).replace(/2026/g, '2027'), M.hosted_by]
        .filter(Boolean)
        .join(' | ') || `${M.short_name} 2027 | ${M.hosted_by}`;
    document.title = ee;
    const se = M.description || '';
    const V = se.slice(0, 200) + (se.length > 200 ? '…' : '');
    const W = typeof window < 'u' ? window.location.origin : '';
    const F = `${W}/faccon27`;
    const re = resolveShareImage(conference.og_image_path, W);
    setMeta('description', V);
    setMeta('og:title', ee, true);
    setMeta('og:description', V, true);
    setMeta('og:type', 'website', true);
    setMeta('og:url', F, true);
    setMeta('og:image', re, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', ee);
    setMeta('twitter:description', V);
    setMeta('twitter:image', re);
  }, [conference]);
  const $ = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setSubmitError(null);
    try {
      await submitFacconInquiry(form);
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(error.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSending(false);
    }
  };
  const _ = conference;
  return (
    <main
      className="relative overflow-x-clip bg-[var(--theme-bg)] text-[var(--theme-text)]"
      style={{
        '--theme-bg': '#1a0508',
        '--theme-surface': '#690507',
        '--theme-surface-soft': '#9A041F',
        '--theme-primary': '#D79265',
        '--theme-primary-dark': '#995835',
        '--theme-primary-soft': '#f5d787',
        '--theme-brown': '#ffffff',
        '--theme-brown-soft': '#c8c8c8',
        '--theme-text': '#ffffff',
        '--theme-border': '#3d1c22',
      }}
    >
      <style>{`
        @keyframes facconFlowerFloatLeft {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(10px, 14px, 0) rotate(2deg); }
        }
        @keyframes facconFlowerFloatRight {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(-10px, 12px, 0) rotate(-2deg); }
        }
        .faccon-flower-left { animation: facconFlowerFloatLeft 14s ease-in-out infinite; transform-origin: top left; }
        .faccon-flower-right { animation: facconFlowerFloatRight 16s ease-in-out infinite; transform-origin: top right; }
        @keyframes facconOfferOrbital {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(14deg) scale(1.08); }
        }
        .faccon-offer-card:hover .faccon-offer-orbit {
          opacity: 1;
          transform: scale(1.04);
        }
        .faccon-offer-card:hover .faccon-offer-icon-shell {
          transform: translateY(-6px) rotate(-6deg);
        }
        .faccon-offer-card:hover .faccon-offer-icon-core {
          transform: scale(1.12);
        }
        .faccon-offer-orbit-spin {
          animation: facconOfferOrbital 6s ease-in-out infinite;
        }
        .faccon-offer-card:hover .faccon-offer-top-line {
          transform: scaleX(1);
          opacity: 1;
        }
        .faccon-offer-card:hover .faccon-offer-bottom-line {
          transform: scaleX(1);
          opacity: 1;
        }
        .faccon-hover-card {
          transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .faccon-hover-card:hover {
          transform: translateY(-6px);
          border-color: color-mix(in srgb, var(--theme-primary) 30%, transparent);
          box-shadow: 0 30px 64px color-mix(in srgb, var(--theme-primary) 14%, transparent);
        }
        @keyframes facconAboutBgOne {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(16px, -18px, 0) scale(1.06); }
        }
        @keyframes facconAboutBgTwo {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(-18px, 14px, 0) scale(1.05); }
        }
        @keyframes facconAboutBgThree {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(14px, 18px, 0) scale(1.08); }
        }
        .faccon-about-bg-one { animation: facconAboutBgOne 11s ease-in-out infinite; }
        .faccon-about-bg-two { animation: facconAboutBgTwo 13s ease-in-out infinite; }
        .faccon-about-bg-three { animation: facconAboutBgThree 15s ease-in-out infinite; }
        .faccon-band-rose {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            180deg,
            #3d040e 0%,
            #220208 50%,
            #3d040e 100%
          );
        }
        .faccon-band-rose .theme-heading,
        .faccon-band-rose .theme-subtext,
        .faccon-band-rose .theme-section-note,
        .faccon-band-rose p {
          color: #ffffff !important;
        }
        .faccon-band-plain {
          position: relative;
          overflow: hidden;
          background: var(--theme-bg);
        }
        .faccon-sticky-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 90;
          background: color-mix(in srgb, var(--theme-surface) 85%, transparent);
          backdrop-filter: blur(12px);
          border-top: 1px solid var(--theme-border);
          box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.4);
          padding: 1rem 0;
        }
        .faccon-lux-section {
          border: 1px solid color-mix(in srgb, var(--theme-surface-soft) 65%, var(--theme-border));
          background: color-mix(in srgb, var(--theme-surface-soft) 88%, var(--theme-surface));
          border-radius: 2rem;
          box-shadow: 0 24px 60px rgba(25, 7, 13, 0.08);
          padding: 1.25rem;
          backdrop-filter: blur(8px);
        }
        @media (min-width: 768px) {
          .faccon-lux-section {
            border-radius: 2.125rem;
            padding: 1.75rem;
          }
        }
        .faccon-speakers-scroll {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .faccon-speakers-scroll::-webkit-scrollbar {
          display: none;
        }
        .faccon-brand-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border-radius: 9999px;
          border: 1px solid color-mix(in srgb, var(--theme-primary) 22%, var(--theme-border));
          background: color-mix(in srgb, var(--theme-surface-soft) 92%, var(--theme-surface-soft));
          color: var(--theme-primary);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          box-shadow: 0 10px 28px color-mix(in srgb, var(--theme-primary) 8%, transparent);
        }
        .faccon-lux-card {
          border: 1px solid color-mix(in srgb, var(--theme-surface-soft) 55%, var(--theme-border));
          background: color-mix(in srgb, var(--theme-surface-soft) 92%, var(--theme-surface));
          box-shadow: 0 24px 60px rgba(25, 7, 13, 0.1);
        }
        .faccon-shine-hover {
          position: relative;
          overflow: hidden;
        }
        .faccon-shine-hover::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.32) 48%, transparent 72%);
          transform: translateX(-130%);
          transition: transform 0.9s ease;
          pointer-events: none;
        }
        .faccon-shine-hover:hover::after {
          transform: translateX(130%);
        }
        .faccon-stats-stage {
          position: relative;
          border-radius: 32px;
          padding: 0.75rem;
          background: linear-gradient(
            145deg,
            color-mix(in srgb, var(--theme-text) 4%, var(--theme-bg)),
            var(--theme-surface),
            color-mix(in srgb, var(--theme-text) 5%, var(--theme-surface-soft))
          );
          border: 1px solid var(--theme-border);
          box-shadow:
            0 0 0 1px color-mix(in srgb, var(--theme-text) 8%, transparent),
            0 28px 64px rgba(25, 7, 13, 0.07),
            inset 0 1px 0 rgba(255, 255, 255, 0.55);
        }
        @media (min-width: 768px) {
          .faccon-stats-stage { padding: 1rem; border-radius: 36px; }
        }
        .faccon-stats-stage::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 2px;
          background: linear-gradient(
            135deg,
            color-mix(in srgb, var(--theme-text) 18%, transparent),
            transparent 40%,
            color-mix(in srgb, var(--theme-text) 12%, transparent)
          );
          -webkit-mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask:
            linear-gradient(#fff 0 0) content-box,
            linear-gradient(#fff 0 0);
          mask-composite: exclude;
          pointer-events: none;
          opacity: 0.55;
        }
      `}</style>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[var(--theme-text)]/[0.04] blur-3xl" />
        <div className="absolute right-[-80px] top-1/3 h-96 w-96 rounded-full bg-[var(--theme-text)]/[0.035] blur-3xl" />
        <div className="absolute bottom-20 left-1/4 h-72 w-72 rounded-full bg-[var(--theme-text)]/[0.03] blur-3xl" />
      </div>
      {isLoading && (
        <div className="relative z-10 flex min-h-[50vh] flex-col items-center justify-center gap-4 px-3 py-24 md:px-4 lg:px-5">
          <div
            className="h-11 w-11 animate-spin rounded-full border-2 border-[var(--theme-primary)] border-t-transparent"
            aria-hidden
          />
          <p className="text-sm font-medium text-[var(--theme-brown-soft)]">Loading conference…</p>
        </div>
      )}
      {loadError && !isLoading && (
        <div className="relative z-10 mx-auto max-w-lg px-3 py-24 text-center md:px-4 lg:px-5">
          <p className="text-[var(--theme-text)]">{loadError}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={A}
              className="rounded-md bg-[var(--theme-primary)] -[#110204] transition hover:bg-[var(--theme-primary-dark)]"
            >
              Try again
            </button>
            <Link to="/" className="text-sm font-bold text-[var(--theme-primary)] underline-offset-4 hover:underline">
              Back to home
            </Link>
          </div>
        </div>
      )}
      {_ && (
        <>
          <motion.section
            className="relative min-h-[78vh] overflow-hidden md:min-h-[85vh]"
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${HERO_FALLBACK_IMAGE})`,
              }}
            />
            {HERO_IMAGES.map((item, index) => (
              <motion.div
                key={item}
                aria-hidden
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${item})`,
                }}
                initial={false}
                animate={{
                  opacity: index === heroIndex ? 1 : 0,
                  scale: index === heroIndex ? 1 : 1.08,
                }}
                transition={{
                  opacity: {
                    duration: 1.2,
                    ease: 'easeInOut',
                  },
                  scale: {
                    duration: HERO_INTERVAL / 1e3 + 1.2,
                    ease: 'linear',
                  },
                }}
              />
            ))}
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-0 bg-linear-to-r from-[#111111]/84 via-[#111111]/28 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-t from-[var(--theme-bg)]/44 via-transparent to-black/6" />
            <div className="pointer-events-none absolute -left-20 top-12 h-56 w-56 rounded-full bg-[var(--theme-surface-soft)]/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-24 right-10 h-48 w-48 rounded-full bg-[var(--theme-primary-soft)]/15 blur-3xl" />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-40 bg-linear-to-t from-[var(--theme-bg)] via-[var(--theme-bg)]/50 to-transparent md:h-48"
            />
            <div className="relative z-10 mx-auto grid min-h-[78vh] w-full max-w-8xl items-end gap-8 px-3 pb-12 pt-24 md:min-h-[85vh] md:px-4 md:pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-5">
              <motion.div className="max-w-3xl lg:max-w-none" variants={stagger} initial="hidden" animate="show">
                <motion.span
                  variants={fadeUpSmall}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)]/25 bg-[var(--theme-surface-soft)]/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.28em] text-[var(--theme-text)]/95 backdrop-blur-md"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {(_.hero.edition || 'FACCON 2027').replace(/2026/g, '2027')}
                </motion.span>
                <motion.h1
                  variants={fadeUpSmall}
                  className="mt-5 text-[2rem] font-light uppercase leading-[0.98] tracking-[-0.04em] text-[var(--theme-text)] md:mt-6 md:text-6xl lg:text-7xl"
                >
                  {_.hero.headline}
                </motion.h1>
                <motion.p
                  variants={fadeUpSmall}
                  className="theme-heading-accent mt-3 text-[1.35rem] font-semibold normal-case text-[var(--theme-text)] md:mt-4 md:text-3xl"
                >
                  {_.conference.full_name}
                </motion.p>
                <motion.p
                  variants={fadeUpSmall}
                  className="mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-[var(--theme-text)]/82 md:mt-5 md:text-lg"
                >
                  {_.hero.tagline}
                </motion.p>
                <motion.div
                  variants={fadeUpSmall}
                  className="mt-6 flex flex-wrap gap-3 text-sm text-[var(--theme-text)]/90 md:mt-8 md:gap-4"
                >
                  <span className="inline-flex items-center gap-2 rounded-md border border-[var(--theme-border)]/20 bg-black/20 px-3 py-2 backdrop-blur-sm">
                    <MapPin className="h-4 w-4 text-[var(--theme-primary-soft)]" />
                    {_.hero.venue_detail}
                    <span className="text-[var(--theme-text)]/50">·</span>
                    {_.hero.venue_display}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md border border-[var(--theme-border)]/20 bg-black/20 px-3 py-2 backdrop-blur-sm">
                    <Calendar className="h-4 w-4 text-[var(--theme-primary-soft)]" />
                    {formatEventDates(_.event_2027?.dates || _.event_2026?.dates)}
                  </span>
                </motion.div>
                <motion.div variants={fadeUpSmall} className="mt-7 flex flex-wrap gap-2.5 md:mt-10 md:gap-3">
                  <button
                    onClick={() => setIsFormOpen(true)}
                    className="faccon-shine-hover inline-flex items-center gap-2 rounded-md bg-[var(--theme-primary)] text-[#110204] shadow-[0_14px_36px_rgba(90,16,35,0.35)] transition hover:-translate-y-0.5 hover:bg-[var(--theme-primary-dark)] px-6 py-3 md:px-8 md:py-3.5 md:text-[11px] md:tracking-[0.22em] font-black uppercase"
                  >
                    Join now
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#offerings"
                    className="faccon-shine-hover inline-flex items-center gap-2 rounded-md border border-[var(--theme-border)]/35 bg-[var(--theme-surface-soft)]/10 px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text)] backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-[var(--theme-surface-soft)] hover:text-[var(--theme-primary)] md:px-8 md:py-3.5 md:text-[11px] md:tracking-[0.22em]"
                  >
                    Explore program
                  </a>
                </motion.div>
                <motion.p
                  variants={fadeUpSmall}
                  className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold text-[var(--theme-text)]/70 md:mt-6 md:text-xs"
                >
                  <Instagram className="h-4 w-4" />
                  {_.hero.follow_cta}
                </motion.p>
              </motion.div>
            </div>
          </motion.section>
          <motion.section
            className="faccon-band-rose relative border-b border-[var(--theme-border)] py-14 md:py-20"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <SectionTitle flowers="both" />
            <div className="relative z-10 mx-auto w-full max-w-6xl px-3 md:px-4 lg:px-5">
              <div className="faccon-stats-stage">
                <motion.div
                  className="relative z-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5"
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                >
                  {[
                    {
                      label: 'People inspired',
                      value: _.stats.attendees,
                      icon: Users,
                    },
                    {
                      label: 'Speakers',
                      value: _.stats.speakers,
                      icon: MicVocal,
                    },
                    {
                      label: 'Brands',
                      value: _.stats.brands,
                      icon: Sparkles,
                    },
                    {
                      label: 'CDE',
                      value: _.stats.cde_points,
                      icon: Award,
                    },
                  ].map((item, index) => (
                    <motion.div
                      key={item.label}
                      variants={fadeUpSmall}
                      whileHover={{
                        y: -8,
                        transition: {
                          duration: 0.24,
                        },
                      }}
                      className="faccon-hover-card group relative overflow-hidden rounded-3xl border border-[var(--theme-border)] bg-linear-to-b from-[var(--theme-surface-soft)] via-[var(--theme-surface-soft)] to-[var(--theme-surface)] px-4 py-5 text-center shadow-[0_14px_34px_rgba(25,7,13,0.06)] md:px-5 md:py-6"
                    >
                      <div className="absolute inset-0 rounded-3xl p-[1.5px] bg-linear-to-br from-[var(--theme-primary)]/25 via-transparent to-[var(--theme-primary-soft)]/20 opacity-50 group-hover:opacity-90 transition-opacity duration-500 z-0" />
                      <div className="absolute inset-[1.5px] rounded-[22px] bg-transparent z-0" />
                      <div className="absolute inset-0 bg-[var(--theme-surface-soft)]/45 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0 pointer-events-none" />
                      <div className="absolute top-0 right-0 w-44 h-44 bg-[var(--theme-text)]/[0.06] rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none transform translate-x-1/2 -translate-y-1/2 z-0" />
                      <div className="absolute -left-16 -bottom-16 w-40 h-40 bg-[var(--theme-text)]/[0.05] rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0" />
                      <div className="absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-[var(--theme-primary)]/40 to-transparent opacity-70 z-0" />
                      <div className="absolute inset-x-6 bottom-0 h-px bg-linear-to-r from-transparent via-[var(--theme-primary-soft)]/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />
                      <div className="relative z-10">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-2.5 py-1 text-[10px] font-black tracking-[0.2em] text-[var(--theme-primary)]">
                            0{index + 1}
                          </span>
                          <span className="h-px w-8 bg-[var(--theme-primary)]/35" />
                        </div>
                        <div className="mx-auto mb-3 relative flex h-13 w-13 items-center justify-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-primary)] transition-all duration-500 group-hover:bg-[var(--theme-primary)] group-hover:text-[#110204] group-hover:scale-110 group-hover:shadow-[0_10px_24px_rgba(90,16,35,0.3)]">
                          <span className="absolute inset-0 rounded-full border border-[var(--theme-primary-soft)]/30 scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                          <item.icon className="h-6 w-6" strokeWidth={1.7} />
                        </div>
                        <p className="text-3xl font-light tracking-tight text-[var(--theme-text)] md:text-4xl transition-all duration-500 group-hover:scale-105 group-hover:text-[var(--theme-primary)]">
                          {item.value}
                        </p>
                        <p className="mt-2 text-[10px] font-black uppercase tracking-[0.28em] text-[var(--theme-brown-soft)] group-hover:text-[var(--theme-primary)] transition-colors duration-300">
                          {item.label}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.section>
          <motion.section
            id="about"
            className="faccon-band-plain relative py-14 md:py-20 px-3 md:px-4 lg:px-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <SectionTitle flowers="none" />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-8 top-24 opacity-20"
              animate={{
                x: [0, 16, 0],
                y: [0, -12, 0],
              }}
              transition={{
                duration: 12,
                repeat: 1 / 0,
                ease: 'easeInOut',
              }}
            >
              <svg className="h-24 w-24 text-[var(--theme-primary)]/22" viewBox="0 0 120 120" fill="none">
                <path d="M96 24C56 26 28 52 24 96c44-4 70-32 72-72Z" fill="currentColor" />
                <path d="M36 82c12-14 24-26 42-40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </motion.div>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute right-10 bottom-16 opacity-20"
              animate={{
                x: [0, -12, 0],
                y: [0, 14, 0],
              }}
              transition={{
                duration: 14,
                repeat: 1 / 0,
                ease: 'easeInOut',
              }}
            >
              <svg className="h-24 w-24 text-[var(--theme-primary-soft)]/22" viewBox="0 0 120 120" fill="none">
                <circle cx="60" cy="60" r="8" fill="currentColor" />
                <ellipse cx="60" cy="26" rx="10" ry="22" fill="currentColor" />
                <ellipse cx="60" cy="94" rx="10" ry="22" fill="currentColor" />
                <ellipse cx="26" cy="60" rx="22" ry="10" fill="currentColor" />
                <ellipse cx="94" cy="60" rx="22" ry="10" fill="currentColor" />
              </svg>
            </motion.div>
            <div className="relative z-10 mx-auto w-full max-w-7xl faccon-lux-section">
              <div className="mb-8 md:mb-10 flex flex-wrap items-center gap-3 md:gap-4">
                <span className="h-px w-8 bg-[var(--theme-primary)] md:w-10" />
                <span className="theme-section-note">{_.conference.hosted_by}</span>
              </div>
              <motion.div
                variants={fadeUpSmall}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                className="mb-10 inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface-soft)]/95 px-4 py-2 text-[10px] font-black uppercase tracking-[0.32em] text-[var(--theme-primary)] shadow-[0_10px_28px_rgba(25,7,13,0.06)]"
              >
                <span className="h-px w-8 bg-[var(--theme-primary)]" />
                {'What is '}
                {_.conference.short_name}?
              </motion.div>
              <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  whileHover={{
                    y: -4,
                    transition: {
                      duration: 0.22,
                    },
                  }}
                  className="group relative text-center lg:text-left"
                >
                  <div className="pointer-events-none absolute -left-6 -top-5 h-24 w-24 rounded-full bg-[var(--theme-primary)]/10 blur-2xl" />
                  <div className="pointer-events-none absolute -right-3 top-16 h-20 w-20 rounded-full bg-[var(--theme-primary-soft)]/14 blur-2xl" />
                  <div className="faccon-brand-badge mb-4 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.24em]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Signature Experience
                  </div>
                  <h2 className="theme-heading text-4xl md:text-5xl xl:text-6xl leading-[1.05] transition-all duration-300 group-hover:tracking-[-0.03em]">
                    India’s premier <span className="theme-heading-accent">aesthetics summit</span>
                  </h2>
                  <p className="theme-subtext mt-8 text-[1.2rem] md:text-[1.35rem] leading-relaxed">
                    {_.conference.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    {[
                      {
                        icon: MapPin,
                        text: _.hero.venue_display,
                      },
                      {
                        icon: Calendar,
                        text: formatEventDates(_.event_2027?.dates || _.event_2026?.dates),
                      },
                      {
                        icon: Users,
                        text: `${_.stats.attendees} expected`,
                      },
                    ].map((item) => (
                      <motion.span
                        key={item.text}
                        whileHover={{
                          y: -3,
                          scale: 1.01,
                          transition: {
                            duration: 0.18,
                          },
                        }}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface-soft)]/90 px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)] shadow-[0_8px_18px_rgba(90,16,35,0.08)] transition-all duration-300 hover:border-[var(--theme-primary)]/35 hover:shadow-[0_14px_30px_rgba(90,16,35,0.14)]"
                      >
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--theme-primary)]/10">
                          <item.icon className="h-3.5 w-3.5" />
                        </span>
                        {item.text}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  variants={popIn}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  whileHover={{
                    y: -6,
                    transition: {
                      duration: 0.25,
                    },
                  }}
                  className="group relative space-y-6 overflow-hidden rounded-[28px] border border-[var(--theme-border)] bg-[var(--theme-surface-soft)]/90 p-8 shadow-[0_24px_60px_rgba(90,16,35,0.08)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[var(--theme-primary)]/35 hover:shadow-[0_34px_70px_rgba(90,16,35,0.16)]"
                >
                  <div className="absolute inset-0 bg-[var(--theme-surface-soft)]/30 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0 pointer-events-none" />
                  <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-[var(--theme-primary-soft)]/12 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none transform translate-x-1/2 -translate-y-1/2 z-0" />
                  <div className="absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-[var(--theme-primary)]/45 to-transparent opacity-70" />
                  <div className="absolute inset-x-8 bottom-0 h-px bg-linear-to-r from-transparent via-[var(--theme-primary-soft)]/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative z-10">
                    <div className="rounded-2xl border border-[var(--theme-border)]/80 bg-[var(--theme-surface-soft)]/75 p-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[var(--theme-primary)]/25 group-hover:shadow-[0_10px_24px_rgba(90,16,35,0.1)]">
                      <div className="mb-2 inline-flex items-center rounded-full bg-[var(--theme-primary)]/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]">
                        About
                      </div>
                      <p className="text-[1.13rem] leading-relaxed text-[var(--theme-brown-soft)]">
                        {_.conference.about}
                      </p>
                    </div>
                    <div className="my-5 h-px w-full bg-linear-to-r from-transparent via-[var(--theme-primary)]/25 to-transparent" />
                    <div className="rounded-2xl border border-[var(--theme-border)]/80 bg-[var(--theme-surface-soft)]/75 p-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[var(--theme-primary)]/25 group-hover:shadow-[0_10px_24px_rgba(90,16,35,0.1)]">
                      <div className="mb-2 inline-flex items-center rounded-full bg-[var(--theme-primary-soft)]/20 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-primary)]">
                        Vision
                      </div>
                      <p className="text-[1.13rem] leading-relaxed text-[var(--theme-brown-soft)]">
                        {_.conference.vision}
                      </p>
                    </div>
                    <div className="mt-5 grid gap-2 sm:grid-cols-2">
                      {['Scientific sessions', 'Hands-on workshops'].map((item) => (
                        <div
                          key={item}
                          className="inline-flex items-center gap-2 rounded-xl border border-[var(--theme-border)]/80 bg-[var(--theme-surface-soft)]/70 px-3 py-2 text-sm font-semibold text-[var(--theme-text)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--theme-primary)]/30 hover:shadow-[0_8px_20px_rgba(90,16,35,0.1)]"
                        >
                          <Check className="h-4 w-4 text-[var(--theme-primary)]" />
                          {item}
                        </div>
                      ))}
                    </div>
                    <motion.p
                      whileHover={{
                        x: 2,
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--theme-primary)]/25 bg-[var(--theme-surface-soft)] px-3 py-1.5 text-sm font-semibold text-[var(--theme-primary)] shadow-sm"
                    >
                      <Sparkles className="h-4 w-4" />
                      {'Hosted by '}
                      {_.conference.hosted_by}
                    </motion.p>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.section>
          {_.offerings.length > 0 && (
            <motion.section
              id="offerings"
              className="faccon-band-rose relative overflow-hidden py-14 md:py-20 px-3 md:px-4 lg:px-5"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <SectionTitle flowers="none" />
              <motion.div
                aria-hidden
                className="pointer-events-none absolute left-6 top-16 z-[1] opacity-22"
                animate={{
                  x: [0, 12, 0],
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 12,
                  repeat: 1 / 0,
                  ease: 'easeInOut',
                }}
              >
                <svg className="h-24 w-24 text-[var(--theme-primary)]/20" viewBox="0 0 120 120" fill="none">
                  <path d="M96 24C56 26 28 52 24 96c44-4 70-32 72-72Z" fill="currentColor" />
                  <path d="M36 82c12-14 24-26 42-40" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </motion.div>
              <motion.div
                aria-hidden
                className="pointer-events-none absolute right-10 bottom-14 opacity-20"
                animate={{
                  x: [0, -10, 0],
                  y: [0, 12, 0],
                }}
                transition={{
                  duration: 14,
                  repeat: 1 / 0,
                  ease: 'easeInOut',
                }}
              >
                <svg className="h-24 w-24 text-[var(--theme-primary-soft)]/20" viewBox="0 0 120 120" fill="none">
                  <circle cx="60" cy="60" r="8" fill="currentColor" />
                  <ellipse cx="60" cy="26" rx="10" ry="22" fill="currentColor" />
                  <ellipse cx="60" cy="94" rx="10" ry="22" fill="currentColor" />
                  <ellipse cx="26" cy="60" rx="22" ry="10" fill="currentColor" />
                  <ellipse cx="94" cy="60" rx="22" ry="10" fill="currentColor" />
                </svg>
              </motion.div>
              <div className="pointer-events-none absolute -left-16 top-0 h-72 w-72 rounded-full bg-[var(--theme-primary)]/10 blur-3xl" />
              <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[var(--theme-primary-soft)]/12 blur-3xl" />
              <div className="relative z-10 mx-auto w-full max-w-8xl faccon-lux-section">
                <motion.div
                  className="relative z-10 mx-auto mb-14 max-w-3xl text-center"
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                >
                  <div className="faccon-brand-badge mb-4 px-4 py-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    Premium Learning Tracks
                  </div>
                  <h2 className="theme-heading text-4xl md:text-5xl xl:text-6xl">
                    {'What’s '}
                    <span className="theme-heading-accent">inside</span>
                  </h2>
                  <p className="theme-subtext mt-6 text-[1rem] md:text-[1.15rem]">{_.conference.about}</p>
                  <div className="mx-auto mt-6 h-px w-44 bg-linear-to-r from-transparent via-[var(--theme-primary)]/45 to-transparent" />
                </motion.div>
                <motion.div
                  className="relative z-10 grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-x-5 md:gap-y-8"
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                >
                  {_.offerings.map((item, index) => {
                    const K = [Sparkles, Users, Award, Calendar, MicVocal, MapPin];
                    const Icon2 = K[index % K.length];
                    return (
                      <motion.div
                        key={`${item.title}-${index}`}
                        variants={fadeUpSmall}
                        whileHover={{
                          y: -6,
                          transition: {
                            duration: 0.22,
                          },
                        }}
                        className="faccon-offer-card group relative overflow-hidden rounded-[30px] border border-[var(--theme-primary)]/18 bg-[var(--theme-surface)] p-5 shadow-[0_20px_46px_rgba(90,16,35,0.07)] backdrop-blur-xl transition-all duration-500 hover:z-20 hover:-translate-y-2 hover:border-[var(--theme-primary)]/35 hover:shadow-[0_34px_74px_rgba(90,16,35,0.16)] md:p-7"
                      >
                        <div className="absolute inset-0 bg-linear-to-br from-[var(--theme-surface-soft)]/70 via-transparent to-[var(--theme-primary)]/6 z-0" />
                        <div className="absolute inset-0 bg-[var(--theme-surface-soft)]/30 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0 pointer-events-none" />
                        <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[var(--theme-primary)]/12 blur-2xl z-0" />
                        <div className="absolute -left-10 -bottom-10 h-24 w-24 rounded-full bg-[var(--theme-primary-soft)]/12 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 z-0" />
                        <div className="faccon-offer-top-line absolute left-6 right-6 top-0 h-[2px] scale-x-0 opacity-60 bg-linear-to-r from-transparent via-[var(--theme-primary)] to-transparent transition-all duration-500 z-0" />
                        <div className="faccon-offer-bottom-line absolute left-10 right-10 bottom-0 h-[2px] scale-x-0 opacity-0 bg-linear-to-r from-transparent via-[var(--theme-primary-soft)] to-transparent transition-all duration-500 z-0" />
                        <div className="relative z-10">
                          <div className="mb-5 flex items-start justify-between">
                            <div className="relative">
                              <div className="faccon-offer-icon-shell relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[var(--theme-primary)]/50 bg-[var(--theme-surface)] shadow-[0_12px_28px_rgba(90,16,35,0.10)] transition-all duration-500 md:h-16 md:w-16">
                                <div className="absolute inset-[6px] rounded-full border border-[var(--theme-primary-soft)]/50" />
                                <div className="faccon-offer-icon-core relative z-10 text-[var(--theme-primary-soft)] drop-shadow-md transition-transform duration-500">
                                  <Icon2 className="h-5 w-5" />
                                </div>
                              </div>
                              <div className="faccon-offer-orbit faccon-offer-orbit-spin absolute inset-[-8px] rounded-full border border-dashed border-[var(--theme-primary-soft)]/45 opacity-0 transition-all duration-700" />
                            </div>
                            <span className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-2.5 py-1 text-[10px] font-black tracking-[0.2em] text-[var(--theme-primary)] transition-all duration-300 group-hover:border-[var(--theme-primary)]/30">
                              0{index + 1}
                            </span>
                          </div>
                          <h3 className="text-[1.1rem] font-bold tracking-tight text-[var(--theme-text)] transition-colors duration-300 group-hover:text-[var(--theme-primary)] md:text-[1.22rem]">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-[0.98rem] leading-relaxed text-[var(--theme-brown-soft)] md:mt-3 md:text-[1.05rem]">
                            {item.description}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>
            </motion.section>
          )}
          {(!!(_.event_2027?.title || _.event_2026?.title) ||
            !!(_.event_2027?.description || _.event_2026?.description) ||
            !!(_.event_2027?.location || _.event_2026?.location) ||
            (_.event_2027?.dates || _.event_2026?.dates)?.length > 0) && (
            <motion.section
              className="faccon-band-plain relative py-14 md:py-20 px-3 md:px-4 lg:px-5"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <SectionTitle flowers="none" />
              <motion.div
                className="faccon-lux-card faccon-shine-hover group relative z-10 mx-auto max-w-5xl overflow-hidden rounded-[28px] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--theme-primary)]/30 md:p-12"
                variants={popIn}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                whileHover={{
                  y: -4,
                  transition: {
                    duration: 0.22,
                  },
                }}
              >
                <div className="pointer-events-none absolute inset-0 bg-[var(--theme-surface-soft)]/30 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0" />
                <div className="pointer-events-none absolute top-0 right-0 h-56 w-56 rounded-full bg-[var(--theme-primary-soft)]/12 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0" />
                <div className="relative z-10 text-center sm:text-left">
                  {_.event_2027?.title || _.event_2026?.title ? (
                    <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[var(--theme-primary)]">
                      {(_.event_2027?.title || _.event_2026?.title).replace(/2026/g, '2027')}
                    </p>
                  ) : null}
                  {_.event_2027?.description || _.event_2026?.description ? (
                    <h2
                      className={`theme-heading text-2xl md:text-4xl ${_.event_2027?.title || _.event_2026?.title ? 'mt-4' : ''}`}
                    >
                      {(_.event_2027?.description || _.event_2026?.description).replace(/2026/g, '2027')}
                    </h2>
                  ) : null}
                  <div className="mt-8 flex flex-wrap gap-6 text-[1.05rem] text-[var(--theme-brown-soft)]">
                    {_.event_2027?.location || _.event_2026?.location ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)]/70 bg-[var(--theme-surface-soft)]/70 px-4 py-2 font-semibold text-[var(--theme-text)] transition-all duration-300 hover:border-[var(--theme-primary)]/30 hover:shadow-[0_10px_24px_rgba(90,16,35,0.1)]">
                        <MapPin className="h-5 w-5 text-[var(--theme-primary)]" />
                        {(_.event_2027?.location || _.event_2026?.location).replace(/2026/g, '2027')}
                      </span>
                    ) : null}
                    {(_.event_2027?.dates || _.event_2026?.dates)?.length > 0 ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--theme-border)]/70 bg-[var(--theme-surface-soft)]/70 px-4 py-2 font-semibold text-[var(--theme-text)] transition-all duration-300 hover:border-[var(--theme-primary)]/30 hover:shadow-[0_10px_24px_rgba(90,16,35,0.1)]">
                        <Calendar className="h-5 w-5 text-[var(--theme-primary)]" />
                        {formatEventDates(_.event_2027?.dates || _.event_2026?.dates)}
                      </span>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            </motion.section>
          )}
          {(_.audience.length > 0 || _.why_attend.length > 0 || _.reference_benefits.length > 0) && (
            <motion.section
              className="faccon-band-rose py-14 md:py-20 px-3 md:px-4 lg:px-5"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <SectionTitle flowers="left" />
              <div
                className={`relative z-10 mx-auto grid w-full max-w-8xl gap-16 faccon-lux-section ${_.audience.length > 0 && (_.why_attend.length > 0 || _.reference_benefits.length > 0) ? 'lg:grid-cols-2' : ''}`}
              >
                {_.audience.length > 0 && (
                  <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewport}>
                    <motion.h2 variants={fadeUpSmall} className="theme-heading text-4xl md:text-5xl">
                      Who is{' '}
                      <span className="theme-heading-accent">
                        {(
                          _.hero.edition ||
                          _.event_2027?.title ||
                          _.event_2026?.title ||
                          _.conference.short_name
                        ).replace(/2026/g, '2027')}
                      </span>{' '}
                      for?
                    </motion.h2>
                    <div className="mt-8 space-y-3" role="list">
                      {_.audience.map((item) => (
                        <motion.div
                          key={item}
                          variants={fadeUpSmall}
                          role="listitem"
                          whileHover={{
                            x: 4,
                            y: -2,
                            transition: {
                              duration: 0.2,
                            },
                          }}
                          className="group flex items-start gap-3 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-4 py-3 text-[1.05rem] font-medium text-[var(--theme-text)] transition-all duration-300 hover:border-[var(--theme-primary)]/25 hover:shadow-[0_16px_34px_rgba(90,16,35,0.1)]"
                        >
                          <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-primary)] transition-transform duration-300 group-hover:scale-110" />
                          {item}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
                {(_.why_attend.length > 0 || _.reference_benefits.length > 0) && (
                  <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={viewport}>
                    {_.why_attend.length > 0 && (
                      <>
                        <motion.h2 variants={fadeUpSmall} className="theme-heading text-4xl md:text-5xl">
                          {'Why '}
                          <span className="theme-heading-accent">attend</span>
                        </motion.h2>
                        <div className="mt-8 space-y-3">
                          {_.why_attend.map((item) => (
                            <motion.div
                              key={item}
                              variants={fadeUpSmall}
                              whileHover={{
                                x: 4,
                                transition: {
                                  duration: 0.2,
                                },
                              }}
                              className="group flex items-start gap-3 rounded-xl border border-transparent bg-[var(--theme-surface-soft)]/0 px-3 py-2 text-[1.08rem] text-[var(--theme-brown-soft)] transition-all duration-300 hover:border-[var(--theme-primary)]/15 hover:bg-[var(--theme-surface-soft)]/70"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--theme-primary)] transition-transform duration-300 group-hover:scale-125" />
                              {item}
                            </motion.div>
                          ))}
                        </div>
                      </>
                    )}
                    {_.reference_benefits.length > 0 && (
                      <motion.div
                        variants={popIn}
                        whileHover={{
                          y: -4,
                          transition: {
                            duration: 0.2,
                          },
                        }}
                        className={`rounded-2xl border border-dashed border-[var(--theme-primary)]/35 bg-[var(--theme-surface-soft)]/80 p-6 ${_.why_attend.length > 0 ? 'mt-10' : ''}`}
                      >
                        <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[var(--theme-primary)]">
                          {_.event_2027?.title || _.event_2026?.title
                            ? `${(_.event_2027?.title || _.event_2026?.title).replace(/2026/g, '2027')} · benefits`
                            : `${_.conference.short_name} 2027 · benefits`}
                        </p>
                        <ul className="mt-4 space-y-2 text-[0.98rem] text-[var(--theme-brown-soft)]">
                          {_.reference_benefits.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span className="text-[var(--theme-primary)]">—</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.section>
          )}
          {_.clinical_workshop_speakers.length > 0 && (
            <motion.section
              className="faccon-band-plain relative py-14 md:py-20 px-3 md:px-4 lg:px-5"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <SectionTitle flowers="none" />
              <div className="relative z-10 mx-auto w-full max-w-8xl faccon-lux-section">
                <div className="mb-3 text-center">
                  <span className="faccon-brand-badge px-4 py-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    Elite Clinical Mentors
                  </span>
                </div>
                <motion.h2
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  className="theme-heading text-center text-4xl md:text-5xl"
                >
                  {'Clinical '}
                  <span className="theme-heading-accent">workshop</span>
                  {' faculty'}
                </motion.h2>
                <motion.div
                  className="mt-10 flex flex-wrap justify-center gap-3"
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                >
                  {_.clinical_workshop_speakers.map((item) => (
                    <motion.span
                      key={item}
                      variants={fadeUpSmall}
                      whileHover={{
                        y: -3,
                        scale: 1.05,
                        transition: {
                          duration: 0.2,
                        },
                      }}
                      className="rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-4 py-2 text-sm font-semibold text-[var(--theme-text)] shadow-sm transition-all duration-300 hover:border-[var(--theme-primary)]/30 hover:bg-[var(--theme-surface)] hover:shadow-[0_14px_28px_rgba(90,16,35,0.14)]"
                    >
                      {item}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.section>
          )}
          {_.speakers.length > 0 && (
            <Speakers
              speakers={_.speakers}
              conferenceShortName={_.conference.short_name}
              heroTagline={_.hero.tagline}
            />
          )}
          <FacconLegacy
            data={[
              {
                year: '2024',
                folder: 'Web-Site-Faccon-2024',
                images: [
                  'C0012T01.JPG',
                  'C0045T01.JPG',
                  'SHIV4184.JPG',
                  'SHIV4184.JPG',
                  'SHIV4195.JPG',
                  'SHIV4211.JPG',
                  'SHIV4225.JPG',
                  'SHIV4254.JPG',
                  'SHIV4263.JPG',
                  'SHIV4269.JPG',
                  'SHIV4317.JPG',
                  'SHIV4320.JPG',
                  'SHIV4325.JPG',
                  'SHIV4331.JPG',
                  'SHIV4336.JPG',
                  'SHIV4338.JPG',
                  'SHIV4348.JPG',
                ],
              },
              {
                year: '2025',
                folder: 'Web-Site-Faccon-2025',
                images: [
                  'C0010T01.JPG',
                  'C0012T01.JPG',
                  'C0013T01.JPG',
                  'C0014T01.JPG',
                  'C0019T01 (2).JPG',
                  'C0051T01.JPG',
                  'DSC00945.JPG',
                  'IMG_1863.JPG',
                  'IMG_1893.JPG',
                  'IMG_1908.JPG',
                  'IMG_1913.JPG',
                  'IMG_1916.JPG',
                  '_ANA1337.JPG',
                  '_ANA1404.JPG',
                  '_ANA1417.JPG',
                  '_ANA1615.JPG',
                ],
              },
              {
                year: '2026',
                folder: 'Web-Site-Faccon-2026',
                images: [
                  'DSC04470.JPG',
                  'DSC04515.JPG',
                  'DSC04526.JPG',
                  'DSC04555.JPG',
                  'DSC04568.JPG',
                  'DSC04572.JPG',
                  'DSC04604.JPG',
                  'DSC04762.JPG',
                  'DSC04847.JPG',
                  'DSC04893.JPG',
                  'DSC04916.JPG',
                  'DSC05060.JPG',
                  'DSC05065.JPG',
                  'DSC05404.JPG',
                  'DSC05805.JPG',
                  'DSC05601.JPG',
                  'DSC05587.JPG',
                  'DSC05623.JPG',
                  'DSC05630.JPG',
                  '_18A9007.JPG',
                ],
              },
            ]}
          />
          {_.workshops.length > 0 && (
            <motion.section
              className="faccon-band-plain relative py-14 md:py-20 px-3 md:px-4 lg:px-5"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <SectionTitle flowers="none" />
              <div className="relative z-10 mx-auto w-full max-w-8xl faccon-lux-section">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  className="text-center"
                >
                  <div className="faccon-brand-badge mb-4 px-4 py-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    Practical Masterclass Tracks
                  </div>
                  <h2 className="theme-heading text-4xl md:text-5xl">
                    {'Workshops & '}
                    <span className="theme-heading-accent">add-ons</span>
                  </h2>
                  <p className="mx-auto mt-4 max-w-2xl text-[1.05rem] text-[var(--theme-brown-soft)]">
                    {_.conference.vision}
                  </p>
                </motion.div>
                <motion.div
                  className="mt-12 space-y-8"
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                >
                  {_.workshops.map((item, index) => (
                    <motion.div
                      key={`${index}-${item.date}-${item.title || ''}`}
                      variants={fadeUpSmall}
                      whileHover={{
                        y: -6,
                        transition: {
                          duration: 0.22,
                        },
                      }}
                      className="faccon-hover-card group relative overflow-hidden rounded-[24px] border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] shadow-[0_18px_44px_rgba(90,16,35,0.07)]"
                    >
                      <div className="absolute inset-0 bg-[var(--theme-surface-soft)]/30 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0 pointer-events-none" />
                      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--theme-primary-soft)]/12 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none transform translate-x-1/2 -translate-y-1/2 z-0" />
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-6 py-4">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[var(--theme-primary)]">
                            {formatEventDate(item.date)}
                          </p>
                          {item.title && (
                            <p className="mt-1 text-lg font-bold text-[var(--theme-text)]">{item.title}</p>
                          )}
                        </div>
                        {item.fee_inr_each != null && item.fee_inr_each !== '' && (
                          <span className="rounded-md border border-[var(--theme-primary)]/25 bg-[var(--theme-surface-soft)] px-3 py-1 text-xs font-bold text-[var(--theme-primary)]">
                            ₹{Number(item.fee_inr_each).toLocaleString('en-IN')}
                            {' each'}
                          </span>
                        )}
                      </div>
                      <ul className="divide-y divide-[var(--theme-border)]/60">
                        {item.sessions.map((item2, index2) => (
                          <li
                            key={`${item.date}-${index2}-${item2.name || 'session'}`}
                            className="px-6 py-4 transition-colors duration-300 hover:bg-[var(--theme-surface-soft)]/65"
                          >
                            <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                <p className="font-bold text-[var(--theme-text)]">{item2.name}</p>
                                {item2.description && (
                                  <p className="mt-2 text-sm leading-relaxed text-[var(--theme-brown-soft)]">
                                    {item2.description}
                                  </p>
                                )}
                              </div>
                              <div className="text-right text-sm font-bold text-[var(--theme-primary)]">
                                {item2.fee_inr != null && item2.fee_inr !== '' && (
                                  <span>₹{Number(item2.fee_inr).toLocaleString('en-IN')}</span>
                                )}
                                {item2.fee_usd != null && item2.fee_usd !== '' && (
                                  <span>
                                    ${Number(item2.fee_usd)}
                                    {' USD'}
                                  </span>
                                )}
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.section>
          )}
          {_.schedule_days.length > 0 && (
            <motion.section
              className="faccon-band-rose relative py-14 md:py-20 px-3 md:px-4 lg:px-5"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <SectionTitle flowers="both" />
              <div className="relative z-10 mx-auto w-full max-w-8xl faccon-lux-section">
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  className="text-center"
                >
                  <div className="faccon-brand-badge mb-4 px-4 py-2">
                    <Sparkles className="h-3.5 w-3.5" />
                    Summit Experience Timeline
                  </div>
                  <h2 className="theme-heading text-4xl md:text-5xl">
                    {'What’s '}
                    <span className="theme-heading-accent">happening</span>
                  </h2>
                  <p className="mx-auto mt-4 max-w-2xl text-[1.05rem] text-[var(--theme-brown-soft)]">
                    {_.conference.about}
                  </p>
                </motion.div>
                <motion.div
                  className="mt-12 grid gap-8 lg:grid-cols-2"
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                >
                  {_.schedule_days.map((item, index) => (
                    <motion.div
                      key={`${item.label}-${index}`}
                      variants={fadeUpSmall}
                      whileHover={{
                        y: -6,
                        transition: {
                          duration: 0.22,
                        },
                      }}
                      className="faccon-hover-card group relative overflow-hidden rounded-[24px] border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] p-8 shadow-[0_18px_44px_rgba(90,16,35,0.06)]"
                    >
                      <div className="absolute inset-0 bg-[var(--theme-surface-soft)]/30 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0 pointer-events-none" />
                      <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--theme-primary-soft)]/12 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none transform translate-x-1/2 -translate-y-1/2 z-0" />
                      <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[var(--theme-primary)]">
                        {item.label}
                      </p>
                      <ul className="mt-6 space-y-3">
                        {(item.items || []).map((item2, index2) => (
                          <li
                            key={`${item.label}-${index2}`}
                            className="flex gap-3 text-[0.98rem] md:text-[1.05rem] text-[var(--theme-brown-soft)]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--theme-primary)]" />
                            {item2}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.section>
          )}
          <motion.div
            aria-hidden
            className="pointer-events-none px-3 md:px-4 lg:px-5"
            initial={{
              opacity: 0,
              y: 8,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={viewport}
          >
            <div className="mx-auto max-w-7xl">
              <div className="relative py-4">
                <div className="h-px w-full bg-linear-to-r from-transparent via-[var(--theme-primary)]/30 to-transparent" />
                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--theme-primary)]/25 bg-[var(--theme-surface-soft)]/95 px-3 py-1 text-[9px] font-black uppercase tracking-[0.26em] text-[var(--theme-primary)]"
                  animate={{
                    y: [0, -2, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: 1 / 0,
                    ease: 'easeInOut',
                  }}
                >
                  {(_.hero.edition || _.event_2027?.title || _.event_2026?.title || _.conference.short_name).replace(
                    /2026/g,
                    '2027',
                  )}
                </motion.div>
              </div>
            </div>
          </motion.div>
          <motion.section
            className="faccon-band-plain relative py-14 md:py-20 px-3 md:px-4 lg:px-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <SectionTitle flowers="none" />
            <motion.div
              className="relative z-10 mx-auto max-w-4xl overflow-hidden rounded-[28px] border border-[var(--theme-border)] bg-linear-to-br from-[var(--theme-primary)] to-[var(--theme-primary-dark)] p-8 text-center text-[var(--theme-text)] shadow-[0_28px_70px_rgba(90,16,35,0.35)] md:p-12"
              variants={popIn}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <div className="mx-auto inline-flex max-w-xl items-center gap-2 rounded-full border border-[var(--theme-border)]/25 bg-[var(--theme-surface-soft)]/10 px-4 py-2 text-center text-[10px] font-black uppercase leading-snug tracking-[0.35em]">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{_.registration.note}</span>
              </div>
              <h2 className="mt-6 text-3xl font-light md:text-4xl">{_.registration.headline}</h2>
              {D.ended ? (
                <p className="mt-8 text-lg text-[var(--theme-text)]/90">
                  {'Event week — see you at '}
                  {_.conference.short_name}.
                </p>
              ) : (
                <div className="mt-8 flex flex-wrap justify-center gap-4 md:gap-8">
                  {[
                    ['Days', D.d],
                    ['Hrs', D.h],
                    ['Min', D.m],
                    ['Secs', D.s],
                  ].map(([M, P]) => (
                    <motion.div
                      key={M}
                      whileHover={{
                        y: -3,
                        scale: 1.03,
                        transition: {
                          duration: 0.18,
                        },
                      }}
                      className="min-w-[72px] rounded-xl border border-[var(--theme-border)]/20 bg-[var(--theme-surface-soft)]/10 px-4 py-4 backdrop-blur-sm transition-all duration-300 hover:border-[var(--theme-border)]/40 hover:bg-[var(--theme-surface-soft)]/15"
                    >
                      <p className="text-3xl font-light tabular-nums md:text-4xl">{String(P).padStart(2, '0')}</p>
                      <p className="mt-1 text-[10px] font-black uppercase tracking-[0.28em] text-[var(--theme-text)]/70">
                        {M}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
              <button
                onClick={() => setIsFormOpen(true)}
                className="mt-10 inline-flex items-center gap-2 rounded-md bg-[var(--theme-surface-soft)] px-10 py-4 text-[11px] font-black uppercase tracking-[0.22em] text-[var(--theme-primary)] transition hover:bg-[var(--theme-surface)]"
                whileHover={{
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.98,
                }}
              >
                Reserve your seat
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.section>
          <motion.section
            className="relative px-3 pb-10 md:px-4 lg:px-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <motion.div
              className="faccon-lux-card faccon-shine-hover group mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 overflow-hidden rounded-[26px] px-6 py-6 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--theme-primary)]/30 md:flex-row md:px-8"
              whileHover={{
                y: -3,
                transition: {
                  duration: 0.2,
                },
              }}
            >
              <div className="pointer-events-none absolute inset-0 bg-[var(--theme-surface-soft)]/25 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0" />
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-[0.28em] text-[var(--theme-primary)]">
                  Priority Registration
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--theme-text)] md:text-3xl">
                  Reserve your FACCON seat with premium support
                </h3>
              </div>
              <div className="relative z-10 flex gap-3">
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="inline-flex px-4 py-3 items-center gap-2 rounded-md bg-[var(--theme-primary)] text-[#110204] transition hover:bg-[var(--theme-primary-dark)] font-black uppercase text-[11px] tracking-[0.22em]"
                >
                  Register Now
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="tel:+919625243100"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--theme-primary)]/30 bg-[var(--theme-surface-soft)] px-6 py-3 text-[11px] font-black uppercase tracking-[0.22em] text-[var(--theme-primary)] transition hover:bg-[var(--theme-surface-soft)]"
                >
                  Talk to Advisor
                </a>
              </div>
            </motion.div>
          </motion.section>
          <motion.section
            id="register"
            className="faccon-band-rose relative py-14 md:py-20 px-3 md:px-4 lg:px-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <SectionTitle flowers="left" />
            <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-2 md:gap-12 faccon-lux-section">
              <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}>
                <h2 className="theme-heading text-[2rem] md:text-5xl">{_.registration.headline}</h2>
                <p className="theme-subtext mt-4 text-[1rem] md:mt-6 md:text-[1.1rem]">{_.registration.note}</p>
                <p className="mt-4 text-sm text-[var(--theme-brown-soft)] md:mt-5">
                  Prefer a human?{' '}
                  <Link
                    to="/contact"
                    className="font-bold text-[var(--theme-primary)] underline-offset-4 hover:underline"
                  >
                    Contact the institute
                  </Link>
                </p>
              </motion.div>
              <motion.div
                variants={popIn}
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                whileHover={{
                  y: -6,
                  transition: {
                    duration: 0.25,
                  },
                }}
                className="faccon-hover-card group relative overflow-hidden rounded-[24px] border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] p-5 shadow-[0_24px_60px_rgba(90,16,35,0.08)] md:rounded-[28px] md:p-8"
              >
                <div className="absolute inset-0 bg-[var(--theme-surface-soft)]/30 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0 pointer-events-none" />
                <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-[var(--theme-primary-soft)]/12 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100 pointer-events-none transform translate-x-1/2 -translate-y-1/2 z-0" />
                <div className="relative z-10">
                  {isSubmitted ? (
                    <p className="text-center text-lg font-semibold text-[var(--theme-primary)]">
                      Thank you — we’ll contact you shortly.
                    </p>
                  ) : (
                    <form onSubmit={$} className="space-y-4 md:space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                        {[
                          ['name', 'Full Name', 'text'],
                          ['email', 'Email Address', 'email'],
                          ['phone', 'Phone Number (10 Digits)', 'tel'],
                          ['title', 'Professional Title', 'text'],
                        ].map(([M, P, K]) => (
                          <div key={M}>
                            <label className="sr-only" htmlFor={M}>
                              {P}
                            </label>
                            <input
                              id={M}
                              type={K}
                              required
                              placeholder={P}
                              value={form[M]}
                              onChange={(event) =>
                                setForm((se) => ({
                                  ...se,
                                  [M]: event.target.value,
                                }))
                              }
                              className="w-full rounded-md border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-4 py-3 text-[var(--theme-text)] outline-none transition-all duration-300 hover:border-[var(--theme-primary)]/35 hover:bg-[var(--theme-surface-soft)] focus:border-[var(--theme-primary)] focus:shadow-[0_0_0_4px_rgba(90,16,35,0.08)] md:py-3.5"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="relative">
                        <label className="sr-only" htmlFor="category">
                          Select Your Category
                        </label>
                        <select
                          id="category"
                          required
                          value={form.category}
                          onChange={(event) =>
                            setForm((P) => ({
                              ...P,
                              category: event.target.value,
                            }))
                          }
                          className="w-full appearance-none rounded-md border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-4 py-3 text-[var(--theme-text)] outline-none transition-all duration-300 hover:border-[var(--theme-primary)]/35 focus:border-[var(--theme-primary)] focus:shadow-[0_0_0_4px_rgba(90,16,35,0.08)] md:py-3.5"
                        >
                          <option value="" disabled>
                            Select Your Category
                          </option>
                          <option value="Doctor">Doctor</option>
                          <option value="Medical Student">Medical Student</option>
                          <option value="Industry Professional">Industry Professional</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[var(--theme-text)]">
                          <ChevronDown className="h-4 w-4" />
                        </div>
                      </div>
                      {submitError && <p className="text-xs font-semibold text-red-500">{submitError}</p>}
                      <button
                        type="submit"
                        disabled={isSending}
                        className="w-full rounded-md bg-[var(--theme-primary)] text-[#110204] transition hover:bg-[var(--theme-primary-dark)] py-3 md:py-4 md:text-[11px] md:tracking-[0.28em] font-black uppercase disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSending ? 'Sending...' : _.registration.submit_label}
                      </button>
                    </form>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.section>
          <motion.section
            className="faccon-band-plain relative py-14 md:py-20 px-3 md:px-4 lg:px-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <SectionTitle flowers="none" />
            <motion.div
              className="faccon-lux-card faccon-shine-hover group relative z-10 mx-auto max-w-5xl overflow-hidden rounded-[24px] p-5 transition-all duration-500 hover:border-[var(--theme-primary)]/25 md:rounded-[28px] md:p-10"
              variants={popIn}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
            >
              <div className="pointer-events-none absolute inset-0 bg-[var(--theme-surface-soft)]/20 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0" />
              <div className="relative z-10">
                <h2 className="theme-heading text-center text-[2rem] md:text-4xl">{_.social_proof.headline}</h2>
                <p className="mx-auto mt-3 max-w-2xl text-center text-[1rem] leading-relaxed text-[var(--theme-brown-soft)] md:mt-4 md:text-[1.1rem]">
                  {_.social_proof.body}
                </p>
                <motion.div
                  className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 md:mt-8 md:gap-4"
                  variants={stagger}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                >
                  {[
                    {
                      label: 'Expected attendees',
                      value: _.stats.attendees,
                    },
                    {
                      label: 'Global speakers',
                      value: _.stats.speakers,
                    },
                    {
                      label: 'Industry partners',
                      value: _.stats.brands,
                    },
                    {
                      label: 'CDE',
                      value: _.stats.cde_points,
                    },
                  ].map((item) => (
                    <motion.div
                      key={item.label}
                      variants={fadeUpSmall}
                      whileHover={{
                        y: -5,
                        transition: {
                          duration: 0.2,
                        },
                      }}
                      className="faccon-hover-card group rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-4 py-3.5 text-center shadow-[0_10px_26px_rgba(90,16,35,0.06)] md:rounded-2xl md:px-5 md:py-4"
                    >
                      <p className="text-2xl font-light tracking-tight text-[var(--theme-text)] transition-transform duration-300 group-hover:scale-105">
                        {item.value}
                      </p>
                      <p className="mt-1 text-[10px] font-black uppercase tracking-[0.26em] text-[var(--theme-brown-soft)] transition-colors duration-300 group-hover:text-[var(--theme-primary)]">
                        {item.label}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
                {_.faq.length > 0 && (
                  <motion.div
                    className="mt-8 space-y-4 border-t border-[var(--theme-border)] pt-7 md:mt-12 md:space-y-6 md:pt-10"
                    variants={stagger}
                    initial="hidden"
                    whileInView="show"
                    viewport={viewport}
                  >
                    <motion.p
                      variants={fadeUpSmall}
                      className="text-center text-[10px] font-black uppercase tracking-[0.35em] text-[var(--theme-primary)]"
                    >
                      You might be wondering
                    </motion.p>
                    {_.faq.map((item, index) => (
                      <motion.div
                        key={`${index}-${item.q}`}
                        variants={fadeUpSmall}
                        whileHover={{
                          y: -2,
                          transition: {
                            duration: 0.18,
                          },
                        }}
                        className="faccon-hover-card group relative overflow-hidden rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-4 py-4 md:rounded-2xl md:px-6 md:py-5"
                      >
                        <div className="absolute inset-0 bg-[var(--theme-surface-soft)]/25 translate-x-[-150%] skew-x-[-25deg] group-hover:translate-x-[250%] transition-transform duration-1000 ease-in-out z-0 pointer-events-none" />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--theme-primary-soft)]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none transform translate-x-1/2 -translate-y-1/2 z-0" />
                        <div className="relative z-10">
                          <button
                            type="button"
                            onClick={() => setOpenFaq((K) => (K === index ? -1 : index))}
                            className="flex w-full items-center justify-between gap-3 text-left"
                            aria-expanded={openFaq === index}
                          >
                            <span className="text-[0.95rem] font-bold text-[var(--theme-text)] md:text-base">
                              {item.q}
                            </span>
                            <ChevronDown
                              className={`h-5 w-5 shrink-0 text-[var(--theme-primary)] transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''}`}
                            />
                          </button>
                          <motion.div
                            initial={false}
                            animate={
                              openFaq === index
                                ? {
                                    height: 'auto',
                                    opacity: 1,
                                    marginTop: 10,
                                  }
                                : {
                                    height: 0,
                                    opacity: 0,
                                    marginTop: 0,
                                  }
                            }
                            transition={{
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p className="text-[0.95rem] leading-relaxed text-[var(--theme-brown-soft)] md:text-[1.02rem]">
                              {item.a}
                            </p>
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.section>
          <motion.section
            className="faccon-band-plain border-t border-[var(--theme-border)] py-12 text-center px-3 md:px-4 lg:px-5"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <motion.div
              whileHover={{
                x: -4,
              }}
              transition={{
                type: 'spring',
                stiffness: 400,
              }}
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-sm font-bold text-[var(--theme-primary)] transition hover:underline"
              >
                ← Back to Aesthetic Institute of India
              </Link>
            </motion.div>
          </motion.section>
          <AnimatePresence>
            {!D.ended && (
              <motion.div
                initial={{
                  y: 100,
                }}
                animate={{
                  y: 0,
                }}
                exit={{
                  y: 100,
                }}
                transition={{
                  duration: 0.5,
                  ease: 'easeOut',
                }}
                className="faccon-sticky-bar"
              >
                <div className="mx-auto flex max-w-8xl flex-col items-center justify-between gap-4 px-4 md:flex-row md:px-6">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--theme-text)]/60 md:text-xs">
                      Registration Closing Soon
                    </span>
                  </div>
                  <div className="flex items-center gap-4 md:gap-8">
                    {[
                      [D.h, 'H'],
                      [D.m, 'Min'],
                      [D.s, 'Secs'],
                    ].map(([M, P]) => (
                      <div key={P} className="flex items-baseline gap-1">
                        <span className="text-xl font-black text-[var(--theme-primary)] md:text-2xl">
                          {String(M).padStart(2, '0')}
                        </span>
                        <span className="text-[10px] font-bold uppercase text-[var(--theme-text)]/40">{P}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center">
                    <Link
                      to="/cart"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--theme-primary)] px-6 py-3 text-[10px] font-black uppercase tracking-[0.1em] text-[var(--theme-bg)] shadow-[0_10px_20px_rgba(212,175,55,0.2)] transition hover:bg-[var(--theme-primary-dark)] hover:scale-105 active:scale-95 md:px-8 md:py-4 md:text-xs"
                    >
                      Last Few Seats Left
                      <Sparkles className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 20,
              }}
              transition={{
                type: 'spring',
                damping: 25,
                stiffness: 300,
              }}
              className="relative w-full max-w-2xl overflow-hidden rounded-[32px] border border-[var(--theme-primary)]/30 bg-[var(--theme-bg)] p-6 shadow-[0_32px_120px_rgba(0,0,0,0.8)] md:p-10"
            >
              <button
                onClick={() => setIsFormOpen(false)}
                className="absolute right-6 top-6 z-50 rounded-full border border-[var(--theme-primary)]/20 bg-white/5 p-2 text-[var(--theme-primary)] transition hover:bg-white/10 hover:scale-110"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative z-10 text-center">
                <h2 className="text-xl font-light uppercase tracking-[0.2em] text-white md:text-2xl">Register for</h2>
                <h3 className="mt-2 text-4xl font-black uppercase tracking-tight text-[var(--theme-primary)] md:text-5xl">
                  {_.conference.short_name}
                  {' 2027'}
                </h3>
                <p className="mt-4 text-sm text-white/60 md:text-base">Fill in your details to secure your spot</p>
                <div className="mt-10">
                  {isSubmitted ? (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      className="rounded-2xl border border-[var(--theme-primary)]/20 bg-[var(--theme-primary)]/5 p-8 text-center"
                    >
                      <Sparkles className="mx-auto mb-4 h-12 w-12 text-[var(--theme-primary)]" />
                      <h4 className="text-2xl font-bold text-white">Registration Received!</h4>
                      <p className="mt-2 text-[var(--theme-brown-soft)]">
                        Thank you for registering. Our team will contact you shortly with the next steps.
                      </p>
                      <button
                        onClick={() => setIsFormOpen(false)}
                        className="mt-8 rounded-md bg-[var(--theme-primary)] px-8 py-3 text-sm font-bold uppercase tracking-widest text-[#110204]"
                      >
                        Close
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={$} className="space-y-4 text-left">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {[
                          ['name', 'Full Name', 'text'],
                          ['email', 'Email Address', 'email'],
                          ['phone', 'Phone Number (10 Digits)', 'tel'],
                          ['title', 'Professional Title', 'text'],
                        ].map(([M, P, K]) => (
                          <div key={M}>
                            <input
                              id={`modal-${M}`}
                              type={K}
                              required
                              placeholder={P}
                              value={form[M]}
                              onChange={(event) =>
                                setForm((se) => ({
                                  ...se,
                                  [M]: event.target.value,
                                }))
                              }
                              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition-all focus:border-[var(--theme-primary)]/50 focus:bg-white/10"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="relative">
                        <select
                          required
                          value={form.category}
                          onChange={(event) =>
                            setForm((P) => ({
                              ...P,
                              category: event.target.value,
                            }))
                          }
                          className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none transition-all focus:border-[var(--theme-primary)]/50 focus:bg-white/10"
                        >
                          <option value="" disabled className="bg-[#090001]">
                            Select Your Category
                          </option>
                          <option value="Doctor" className="bg-[#090001]">
                            Doctor
                          </option>
                          <option value="Medical Student" className="bg-[#090001]">
                            Medical Student
                          </option>
                          <option value="Industry Professional" className="bg-[#090001]">
                            Industry Professional
                          </option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
                      </div>
                      {submitError && <p className="text-xs font-semibold text-red-500">{submitError}</p>}
                      <button
                        type="submit"
                        disabled={isSending}
                        className="w-full rounded-xl bg-[var(--theme-primary)] py-5 text-xs font-black uppercase tracking-[0.3em] text-[#110204] transition hover:bg-[var(--theme-primary-soft)] hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSending ? 'Registering...' : 'Register Now'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
};
