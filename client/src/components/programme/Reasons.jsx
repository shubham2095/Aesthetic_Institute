import { PROGRAMME_REASONS } from '@/data/programmes.js';
import { SectionHeading } from '@/components/programme/SectionHeading.jsx';
export const Reasons = () => (
  <section id="why-us" className="scroll-mt-20 py-16 md:py-21">
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
      <SectionHeading
        eyebrow="Why Aesthetic Institute of India"
        title="Trained by clinicians who"
        accent="still treat patients"
        text="Since 2010 the institute has trained doctors, dentists and nurses across India in aesthetic medicine, with the same protocols we use in our own practice."
      />
      <div className="mt-11 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--theme-border)] bg-[var(--theme-border)] sm:grid-cols-2 lg:grid-cols-3">
        {PROGRAMME_REASONS.map((item) => (
          <div key={item.title} className="m26-reveal bg-white px-7 py-8">
            <span className="m26-serif text-[1.5rem] italic text-[var(--gold)]" aria-hidden>
              {item.numeral}
            </span>
            <h3 className="mt-2.5 text-[1.02rem] font-extrabold text-[var(--theme-text)]">{item.title}</h3>
            <p className="mt-2.5 text-[0.85rem] leading-[1.75] text-[var(--theme-brown-soft)]">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
