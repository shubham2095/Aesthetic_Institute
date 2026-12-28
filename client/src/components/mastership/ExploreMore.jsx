import { CourseCard } from '@/components/CourseCard.jsx';
import { slugify } from '@/lib/courses.js';
export const ExploreMore = () => {
  const e = [
    {
      title: 'Laser & Light Therapy Treatment',
      image: '/home1/Laser-Light-Therapy-Treatment.png',
    },
    {
      title: 'Laser & Light Hair Removal',
      image: '/home1/Laser-Light-Hair-Removal.png',
    },
    {
      title: 'Hair Transplant',
      image: '/home1/Hair-Transplant.png',
    },
    {
      title: 'MASTER COURSE IN DIMPLEPLASTY',
      image: '/home1/cosmetic-surgery-img2-2025.jpg',
    },
  ].map((item) => ({
    ...item,
    slug: slugify(item.title),
  }));
  return (
    <section className="py-16 bg-white relative overflow-hidden border-t border-[var(--theme-border)]/50">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--theme-primary)]/6 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--theme-surface)]/90 rounded-full blur-[100px] -translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl text-center md:text-left mx-auto md:mx-0">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <span className="w-12 h-px bg-[var(--theme-primary)]" />
              <span className="theme-section-note">Explore More</span>
            </div>
            <h2 className="theme-heading text-5xl md:text-6xl">
              {'Related '}
              <span className="theme-heading-accent">Programs</span>
            </h2>
          </div>
          <div className="pb-2">
            <p className="theme-subtext max-w-sm md:text-right">
              "Discover additional pathways to elevate your aesthetic expertise."
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {e.map((item, index) => (
            <CourseCard key={index} course={item} index={index} />
          ))}
        </div>
        <div className="mt-20 flex items-center justify-center gap-4 opacity-50">
          <div className="h-px w-24 bg-linear-to-r from-transparent to-[var(--theme-primary)]" />
          <div className="w-2 h-2 rounded-full bg-[var(--theme-primary)] rotate-45" />
          <div className="h-px w-24 bg-linear-to-l from-transparent to-[var(--theme-primary)]" />
        </div>
      </div>
    </section>
  );
};
