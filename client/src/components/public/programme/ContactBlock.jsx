import { CONTACT } from '@/data/programmes.js';
import { LeadForm } from '@/components/public/programme/LeadForm.jsx';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SectionHeading } from '@/components/public/programme/SectionHeading.jsx';
import { siteText, withExtras } from '@/context/content.js';
export const CONTACT_ITEMS = withExtras(siteText('programme/ContactBlock', 'CONTACT_ITEMS'), [{ icon: Phone, value: CONTACT.phone, href: CONTACT.phoneHref }, { icon: Mail, value: CONTACT.email, href: `mailto:${CONTACT.email}` }, { icon: MapPin, value: CONTACT.address }]);
export const ContactBlock = ({ programme }) => (
  <section id="contact" className="scroll-mt-20 py-16 md:py-21">
    <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-14">
        <div>
          <SectionHeading
            eyebrow={siteText('programme/ContactBlock', 'talk_to_an_advisor')}
            title={siteText('programme/ContactBlock', 'begin_your')}
            accent="mastership"
            text={`Questions on curriculum, fees, EMI or accommodation in ${programme.city}? Leave your details and an academic advisor will call you back the same working day.`}
            className="max-w-[44ch]"
          />
          <dl className="m26-reveal mt-8 flex flex-col gap-5.5">
            {CONTACT_ITEMS.map(({ icon: Icon6, label, value, href }) => (
              <div key={label} className="flex items-center gap-4">
                <span className="grid h-11.5 w-11.5 shrink-0 place-items-center rounded-full border border-[var(--theme-border)] bg-white text-[var(--theme-primary)] shadow-[0_8px_20px_rgba(90,16,35,0.06)]">
                  <Icon6 size={18} aria-hidden />
                </span>
                <div className="min-w-0">
                  <dt className="text-[0.6rem] font-extrabold uppercase tracking-[0.22em] text-[#a2848d]">{label}</dt>
                  <dd className="m26-serif mt-1 text-[1.14rem] break-words text-[var(--theme-text)]">
                    {href ? (
                      <a href={href} className="transition-colors hover:text-[var(--theme-primary)]">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
        <div className="m26-reveal overflow-hidden rounded-[14px] border border-[var(--theme-border)] bg-white shadow-[0_18px_40px_rgba(90,16,35,0.10)]">
          <div className="border-b border-[var(--theme-border)] bg-[var(--theme-surface-soft)] px-6 pt-7 pb-5 sm:px-8">
            <h3 className="text-[1.24rem] font-extrabold text-[var(--theme-text)]">
              {siteText('programme/ContactBlock', 'request_details_for')}{' '}
              {programme.shortTitle}
            </h3>
            <p className="mt-2 text-[0.84rem] font-light text-[var(--theme-brown-soft)]">{siteText('programme/ContactBlock', 'name_phone_and_email_is')}</p>
          </div>
          <div className="px-6 pt-7 pb-8 sm:px-8">
            <LeadForm
              variant="contact"
              formId="contact-enquiry"
              submitLabel={siteText('programme/ContactBlock', 'send_enquiry')}
              programme={programme}
              sourceNote="contact form"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);
