import {
  ArrowUpRight,
  Award,
  Briefcase,
  ClipboardList,
  GraduationCap,
  HeartHandshake,
  Mail,
  Megaphone,
  MessageCircle,
  TrendingUp,
  Users,
} from 'lucide-react';
import { PageHero } from '@/components/PageHero.jsx';
import { whatsappLink } from '@/components/mastership/content.jsx';
export const CAREER_HIGHLIGHTS = [
  {
    icon: <Award size={18} />,
    label: 'Clinical-First Culture',
  },
  {
    icon: <TrendingUp size={18} />,
    label: 'Real Growth Pathways',
  },
  {
    icon: <Users size={18} />,
    label: 'Collaborative Team',
  },
];
export const CAREER_REASONS = [
  {
    icon: <Award size={22} />,
    title: 'Clinical Excellence',
    desc: 'Work alongside practitioners who set the standard in aesthetic medicine education, with mentorship built into every role.',
  },
  {
    icon: <TrendingUp size={22} />,
    title: 'Real Growth Pathways',
    desc: 'Clear paths to grow — from certifications to leadership, we invest in the people who help us grow.',
  },
  {
    icon: <HeartHandshake size={22} />,
    title: 'Collaborative Team',
    desc: 'A close-knit, supportive team where every department works together toward the same clinical mission.',
  },
  {
    icon: <Users size={22} />,
    title: '5000+ Alumni Impact',
    desc: 'Be part of a team whose work has shaped the careers of thousands of aesthetic practitioners across India.',
  },
];
export const CAREER_ROLES = [
  {
    icon: <GraduationCap size={24} />,
    title: 'Training & Faculty',
    desc: 'Clinical trainers, subject-matter experts, and program mentors for our certificate and diploma courses.',
  },
  {
    icon: <ClipboardList size={24} />,
    title: 'Front Desk & Patient Care',
    desc: 'Coordinators and support staff who manage enrollments, scheduling, and the on-campus experience.',
  },
  {
    icon: <Megaphone size={24} />,
    title: 'Marketing & Growth',
    desc: 'Content, social media, and outreach roles helping us reach the next generation of practitioners.',
  },
  {
    icon: <Briefcase size={24} />,
    title: 'Operations & Admin',
    desc: 'Operations, counselling, and administrative roles that keep the institute running smoothly.',
  },
];
export const CareersPage = () => {
  const e = (r) =>
    whatsappLink(`Hi! I'm interested in opportunities in ${r} at Aesthetic Institute of India. Here's a bit about me:`);
  return (
    <div className="bg-(--theme-bg) overflow-x-hidden w-full">
      <PageHero
        eyebrow="Careers"
        title="Job"
        accent="Opportunities"
        description="Join a team that's redefining aesthetic education in India. We're always looking for passionate clinicians, educators, and professionals to grow with us."
        highlights={CAREER_HIGHLIGHTS}
      />
      <section className="relative z-10 px-6 py-16 md:px-16 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-4 rounded-full border border-(--theme-border) bg-white px-5 py-2.5 shadow-[0_12px_32px_rgba(90,16,35,0.05)]">
              <span className="block w-10 h-px bg-(--theme-primary)" />
              <span className="text-[11px] text-(--theme-primary) font-black uppercase tracking-[0.35em]">
                Why Aesthetic Institute of India
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extralight text-(--theme-text) leading-tight mt-3">
              {'Build Your Career '}
              <br />
              <span className="font-serif italic text-(--theme-primary-soft)">With Purpose</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {CAREER_REASONS.map((item, index) => (
              <div
                key={index}
                className="group rounded-3xl border border-(--theme-border) bg-white p-8 shadow-[0_15px_35px_rgba(25,7,13,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-(--theme-primary-soft)/30 hover:shadow-[0_25px_50px_rgba(90,16,35,0.12)]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--theme-primary) text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-(--theme-text) mb-2">{item.title}</h3>
                <p className="text-sm text-(--theme-brown-soft) leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative z-10 px-6 pb-16 md:px-16 md:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-4 rounded-full border border-(--theme-border) bg-white px-5 py-2.5 shadow-[0_12px_32px_rgba(90,16,35,0.05)]">
              <span className="block w-10 h-px bg-(--theme-primary)" />
              <span className="text-[11px] text-(--theme-primary) font-black uppercase tracking-[0.35em]">
                Where You Could Fit
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extralight text-(--theme-text) leading-tight mt-3">
              {"Teams We're "}
              <span className="font-serif italic text-(--theme-primary-soft)">Always Growing</span>
            </h2>
            <p className="mt-6 text-lg text-(--theme-brown-soft) font-light leading-relaxed max-w-2xl mx-auto">
              We don't always have an open req posted for every team — reach out and we'll let you know what's
              available.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {CAREER_ROLES.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[30px] border border-(--theme-border) bg-white p-8 md:p-10 shadow-[0_24px_60px_-15px_rgba(90,16,35,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_35px_70px_-15px_rgba(90,16,35,0.15)]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-(--theme-surface) text-(--theme-primary) border border-(--theme-border) transition-all duration-500 group-hover:bg-(--theme-primary) group-hover:text-white">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-(--theme-text) mb-3">{item.title}</h3>
                <p className="text-sm text-(--theme-brown-soft) leading-relaxed mb-8">{item.desc}</p>
                <a
                  href={e(item.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full border border-(--theme-primary) px-6 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-(--theme-primary) transition-all hover:bg-(--theme-primary) hover:text-white"
                >
                  <MessageCircle size={15} />
                  Apply via WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative z-10 px-6 pb-24 md:px-16 md:pb-32">
        <div className="mx-auto max-w-7xl relative overflow-hidden rounded-[32px] md:rounded-[48px] border border-(--theme-primary)/15 bg-linear-to-br from-(--theme-text) to-[#1a0a0e] p-8 sm:p-12 md:p-16 shadow-[0_45px_120px_rgba(90,16,35,0.18)]">
          <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-(--theme-primary)/15 blur-[100px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-56 w-56 rounded-full bg-emerald-500/10 blur-[100px]" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10 text-center lg:text-left">
            <div className="max-w-xl mx-auto lg:mx-0">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight text-white leading-tight">
                {"Don't See the "}
                <span className="font-serif italic text-[#e6b3c3]">Right Fit?</span>
              </h2>
              <p className="mt-5 text-base md:text-lg text-white/60 font-light leading-relaxed max-w-md mx-auto lg:mx-0">
                Send us your CV anyway. We're always open to meeting people who care about clinical education as much as
                we do.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-end">
              <a
                href={whatsappLink(
                  "Hi! I'd like to register my interest for future opportunities at Aesthetic Institute of India. Here's a bit about me:",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-4 rounded-full bg-emerald-500 px-10 py-5 text-xs font-black uppercase tracking-[0.25em] text-white shadow-[0_20px_48px_rgba(16,185,129,0.35)] transition-all hover:bg-emerald-400 hover:-translate-y-1.5 active:scale-95"
              >
                <MessageCircle size={18} />
                Apply on WhatsApp
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
              <a
                href="mailto:aestheticinstituteindia@gmail.com?subject=Career%20Application"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-10 py-5 text-xs font-black uppercase tracking-[0.25em] text-white backdrop-blur-md transition-all hover:bg-white/10 hover:-translate-y-1.5"
              >
                <Mail size={16} />
                Email Your CV
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
