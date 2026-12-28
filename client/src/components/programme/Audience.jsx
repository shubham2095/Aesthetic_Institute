import { BriefcaseMedical, HeartPulse, Smile, Stethoscope } from 'lucide-react';
import { PROGRAMME_AUDIENCE } from '@/data/programmes.js';
import { SectionHeading } from '@/components/programme/SectionHeading.jsx';
export const AUDIENCE_ICONS = {
  stethoscope: Stethoscope,
  tooth: Smile,
  nurse: HeartPulse,
  kit: BriefcaseMedical,
};
export const Audience = () => (
  <section id="eligibility" className="scroll-mt-20 bg-linear-to-b from-white to-[var(--theme-surface)] py-16 md:py-21">
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <div>
          <SectionHeading
            eyebrow="Who can enrol"
            title="Built for the"
            accent="medically qualified"
            text="These are clinical programmes involving injectables, energy-based devices and live patients. Admission is therefore restricted to qualified medical professionals."
            className="max-w-[46ch]"
          />
          <p className="m26-reveal mt-6 rounded-r-lg border-l-[3px] border-[var(--gold)] bg-[var(--gold-wash)] px-6 py-4.5 text-[0.86rem] leading-[1.7] text-[#6f5322]">
            Carry your degree certificate and registration number for verification at check-in. Final-year students may
            apply with a letter from their institution.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROGRAMME_AUDIENCE.map((item) => {
            const Icon5 = AUDIENCE_ICONS[item.icon] || Stethoscope;
            return (
              <li
                key={item.title}
                className="m26-reveal flex flex-col gap-3 rounded-[10px] border border-[var(--theme-border)] bg-white px-6 py-6 shadow-[0_8px_20px_rgba(90,16,35,0.06)]"
              >
                <span className="grid h-10.5 w-10.5 place-items-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-primary)]">
                  <Icon5 size={19} aria-hidden />
                </span>
                <h3 className="text-[0.98rem] font-extrabold text-[var(--theme-text)]">{item.title}</h3>
                <p className="text-[0.8rem] leading-relaxed text-[var(--theme-brown-soft)]">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);
