import { siteText } from '@/context/content.js';
import { Building2, IndianRupee, ShieldCheck, Users } from 'lucide-react';
import { PROGRAMME_PERKS } from '@/data/programmes.js';
export const PERK_ICONS = {
  shield: ShieldCheck,
  users: Users,
  rupee: IndianRupee,
  campus: Building2,
};
export const Perks = () => (
  <section aria-label={siteText('programme/Perks', 'why_professionals_train_with_us')} className="border-b border-[var(--theme-border)] bg-white">
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {PROGRAMME_PERKS.map((item, index) => {
          const Icon4 = PERK_ICONS[item.icon] || ShieldCheck;
          return (
            <li
              key={item.title}
              className={[
                'flex items-start gap-4 border-[var(--theme-border)] py-7 lg:py-8',
                'sm:px-6 sm:first:pl-0 lg:last:pr-0',
                index < PROGRAMME_PERKS.length - 1 ? 'border-b' : '',
                index < 2 ? 'sm:border-b' : 'sm:border-b-0',
                index % 2 === 0 ? 'sm:border-r' : '',
                'lg:border-b-0',
                index < PROGRAMME_PERKS.length - 1 ? 'lg:border-r' : 'lg:border-r-0',
              ].join(' ')}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-[#ecdfc6] bg-[var(--gold-wash)] text-[var(--gold)]">
                <Icon4 size={20} aria-hidden />
              </span>
              <div className="min-w-0">
                <h3 className="text-[0.94rem] font-bold text-[var(--theme-text)]">{item.title}</h3>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-[var(--theme-brown-soft)]">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);
