import { LegalLayout, LegalList, LegalSection } from '@/components/public/legal/Legal.jsx';
import { siteText } from '@/context/content.js';
export const TermsPage = () => (
  <div className="min-h-screen bg-linear-to-b from-[#f8f4f2] via-[#f3ece8] to-[#ece2dc] text-(--theme-text) pt-12 pb-20 px-2 md:px-12">
    <div className="max-w-7xl mx-auto">
      <div className="rounded-[40px] border border-(--theme-border) bg-white/78 backdrop-blur-xl px-8 py-12 md:px-16 md:py-20 shadow-[0_24px_60px_rgba(90,16,35,0.08)]">
        <LegalLayout title={siteText('pages/TermsConditions', 'terms')} accentTitle="Conditions" lastUpdated="March 08, 2025" />
        <div className="space-y-16">
          <LegalSection title={siteText('pages/TermsConditions', '1')} accentTitle="Introduction">
            <p className="text-sm leading-relaxed">
              {siteText('pages/TermsConditions', 'welcome_to_the_aesthetic_institute')}{' '}
              <a href={siteText('pages/TermsConditions', 'href_beige_camel_741978_hostingersite_com')} className="text-(--theme-primary) underline">{siteText('pages/TermsConditions', 'https_beige_camel_741978_hostingersite')}</a>
              {' '}{siteText('pages/TermsConditions', 'website_you_agree_to_comply')}
            </p>
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '2_intellectual')} accentTitle={siteText('pages/TermsConditions', 'property_rights')}>
            <p className="text-sm leading-relaxed">{siteText('pages/TermsConditions', 'all_content_on_this_website')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '3_use_of')} accentTitle="Website">
            <div>
              <p className="text-sm mb-4">
                <strong className="text-(--theme-text)">{siteText('pages/TermsConditions', 'eligibility')}</strong>
                {' '}{siteText('pages/TermsConditions', 'users_must_be_at_least')}
              </p>
              <p className="text-sm mb-4">
                <strong className="text-(--theme-text)">{siteText('pages/TermsConditions', 'user_conduct')}</strong>
                {' '}{siteText('pages/TermsConditions', 'you_agree_not_to')}
              </p>
              <LegalList
                items={siteText('pages/TermsConditions', 'list_use_the_website_for_any')}
              />
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '4_course_enrollment')} accentTitle={siteText('pages/TermsConditions', 'and_payments')}>
            <div>
              <p className="text-sm mb-4">
                <strong className="text-(--theme-text)">{siteText('pages/TermsConditions', 'enrollment')}</strong>
                {' '}{siteText('pages/TermsConditions', 'enrollment_in_our_courses_or')}
              </p>
              <p className="text-sm">
                <strong className="text-(--theme-text)">{siteText('pages/TermsConditions', 'payments')}</strong>
                {' '}{siteText('pages/TermsConditions', 'all_fees_must_be_paid')}
              </p>
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '5')} accentTitle="Disclaimers">
            <div>
              <p className="text-sm mb-4">
                <strong className="text-(--theme-text)">{siteText('pages/TermsConditions', 'medical_disclaimer')}</strong>
                {' '}{siteText('pages/TermsConditions', 'the_content_provided_on_this')}
              </p>
              <p className="text-sm">
                <strong className="text-(--theme-text)">{siteText('pages/TermsConditions', 'no_guarantees')}</strong>
                {' '}{siteText('pages/TermsConditions', 'we_do_not_guarantee_that')}
              </p>
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '6_limitation')} accentTitle="of Liability">
            <p className="text-sm leading-relaxed">{siteText('pages/TermsConditions', 'to_the_fullest_extent_permitted')}</p>
            <LegalList
              items={siteText('pages/TermsConditions', 'list_your_use_or_inability_to')}
            />
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '7')} accentTitle="Indemnification">
            <p className="text-sm leading-relaxed">{siteText('pages/TermsConditions', 'you_agree_to_indemnify_defend')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '8_changes')} accentTitle="to Terms">
            <p className="text-sm leading-relaxed">{siteText('pages/TermsConditions', 'we_reserve_the_right_to')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '9_governing')} accentTitle="Law">
            <p className="text-sm leading-relaxed">{siteText('pages/TermsConditions', 'these_terms_are_governed_by')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/TermsConditions', '10_contact')} accentTitle="Us">
            <p className="text-sm leading-relaxed opacity-80 mb-6">{siteText('pages/TermsConditions', 'if_you_have_any_questions')}</p>
            <div className="space-y-4">
              <p className="text-sm">
                <strong className="text-(--theme-text)">{siteText('pages/TermsConditions', 'address')}</strong>
                {' '}{siteText('pages/TermsConditions', 'ae_192_shalimar_bagh_delhi')}
              </p>
              <p className="text-sm">
                <strong className="text-(--theme-text)">{siteText('pages/TermsConditions', 'email')}</strong>{' '}
                <a
                  href={siteText('pages/TermsConditions', 'href_hellosmilingfaces_gmail_com')}
                  className="text-(--theme-primary) underline font-semibold transition-colors hover:text-(--theme-primary-dark)"
                >{siteText('pages/TermsConditions', 'hellosmilingfaces_gmail_com')}</a>
              </p>
            </div>
            <div className="mt-12 p-10 rounded-4xl bg-(--theme-primary) text-white text-center shadow-[0_20px_40px_rgba(90,16,35,0.15)]">
              <p className="text-base uppercase tracking-[0.2em] font-bold mb-4 opacity-80">{siteText('pages/TermsConditions', 'final_note')}</p>
              <p className="text-sm font-medium leading-relaxed">
                {siteText('pages/TermsConditions', 'by_using_our_services_you')}
              </p>
            </div>
          </LegalSection>
        </div>
      </div>
    </div>
  </div>
);
