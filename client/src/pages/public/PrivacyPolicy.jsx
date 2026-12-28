import { LegalLayout, LegalList, LegalSection } from '@/components/public/legal/Legal.jsx';
import { siteText, withExtras } from '@/context/content.js';
export const PrivacyPolicyPage = () => (
  <div className="min-h-screen bg-linear-to-b from-[#f8f4f2] via-[#f3ece8] to-[#ece2dc] text-(--theme-text) pt-12 pb-20 px-2 md:px-12">
    <div className="max-w-7xl mx-auto">
      <div className="rounded-[40px] border border-(--theme-border) bg-white/78 backdrop-blur-xl px-8 py-12 md:px-16 md:py-20 shadow-[0_24px_60px_rgba(90,16,35,0.08)]">
        <LegalLayout title={siteText('pages/PrivacyPolicy', 'privacy')} accentTitle="Policy" lastUpdated="March 08, 2025" />
        <div className="space-y-16">
          <LegalSection>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'this_privacy_policy_describes_our')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'we_use_your_personal_data')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'interpretation_and')} accentTitle="Definitions">
            <div>
              <h3 className="theme-card-title text-2xl mb-3">{siteText('pages/PrivacyPolicy', 'interpretation')}</h3>
              <p className="text-sm">{siteText('pages/PrivacyPolicy', 'the_words_of_which_the')}</p>
            </div>
            <div>
              <h3 className="theme-card-title text-2xl mb-4">{siteText('pages/PrivacyPolicy', 'definitions')}</h3>
              <p className="text-sm mb-6">{siteText('pages/PrivacyPolicy', 'for_the_purposes_of_this')}</p>
              <LegalList
                items={siteText('pages/PrivacyPolicy', 'list_account')}
              />
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'collecting_and_using_your')} accentTitle={siteText('pages/PrivacyPolicy', 'personal_data')}>
            <div>
              <h3 className="theme-card-title text-2xl mb-3">{siteText('pages/PrivacyPolicy', 'types_of_data_collected')}</h3>
              <h4 className="theme-card-body font-bold text-(--theme-primary) mb-4 uppercase text-sm tracking-widest">{siteText('pages/PrivacyPolicy', 'personal_data')}</h4>
              <p className="text-sm mb-6">{siteText('pages/PrivacyPolicy', 'while_using_our_service_we')}</p>
              <LegalList
                columns={2}
                items={siteText('pages/PrivacyPolicy', 'list_email_address')}
              />
            </div>
            <div className="pt-6">
              <h4 className="theme-card-body font-bold text-(--theme-primary) mb-4 uppercase text-sm tracking-widest">{siteText('pages/PrivacyPolicy', 'usage_data')}</h4>
              <p className="text-sm leading-relaxed mb-4">{siteText('pages/PrivacyPolicy', 'usage_data_is_collected_automatically')}</p>
              <p className="text-sm leading-relaxed mb-4">{siteText('pages/PrivacyPolicy', 'usage_data_may_include_information')}</p>
              <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'when_you_access_the_service')}</p>
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'tracking_technologies')} accentTitle={siteText('pages/PrivacyPolicy', 'and_cookies')}>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'we_use_cookies_and_similar')}</p>
            <div className="grid grid-cols-1 gap-6">
              <div className="p-6 rounded-3xl bg-white border border-(--theme-border) shadow-sm">
                <h4 className="theme-card-title mb-3">{siteText('pages/PrivacyPolicy', 'cookies_or_browser_cookies')}</h4>
                <p>{siteText('pages/PrivacyPolicy', 'a_cookie_is_a_small')}</p>
              </div>
              <div className="p-6 rounded-3xl bg-white border border-(--theme-border) shadow-sm">
                <h4 className="theme-card-title mb-3">{siteText('pages/PrivacyPolicy', 'web_beacons')}</h4>
                <p>{siteText('pages/PrivacyPolicy', 'certain_sections_of_our_service')}</p>
              </div>
            </div>
            <div className="space-y-8 pt-6">
              <h3 className="theme-card-title text-xl">{siteText('pages/PrivacyPolicy', 'types_of_cookies_we_use')}</h3>
              <div className="space-y-6">
                {withExtras(siteText('pages/PrivacyPolicy', 'list_necessary_essential_cookies'), [{ type: siteText('pages/PrivacyPolicy', 'session_cookies') }, { type: siteText('pages/PrivacyPolicy', 'persistent_cookies') }, { type: siteText('pages/PrivacyPolicy', 'persistent_cookies') }]).map((item, index) => (
                  <div key={index} className="border-l-2 border-(--theme-primary) pl-6 py-2">
                    <h4 className="theme-card-title text-xl text-(--theme-primary)">{item.title}</h4>
                    <p className="text-xs uppercase tracking-widest font-black text-(--theme-brown-soft) mt-1 mb-3">
                      {siteText('pages/PrivacyPolicy', 'type')}{' '}
                      {item.type}
                      {' '}{siteText('pages/PrivacyPolicy', 'administered_by')}{' '}
                      {item.admin}
                    </p>
                    <p className="text-sm">{item.purpose}</p>
                  </div>
                ))}
              </div>
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'use_of_your')} accentTitle={siteText('pages/PrivacyPolicy', 'personal_data')}>
            <p>{siteText('pages/PrivacyPolicy', 'the_company_may_use_personal')}</p>
            <LegalList
              items={siteText('pages/PrivacyPolicy', 'list_to_provide_and_maintain_our')}
            />
            <div className="pt-8">
              <h3 className="theme-card-title text-xl mb-6">{siteText('pages/PrivacyPolicy', 'sharing_your_personal_information')}</h3>
              <LegalList
                items={siteText('pages/PrivacyPolicy', 'list_with_service_providers')}
              />
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'retention_of_your')} accentTitle={siteText('pages/PrivacyPolicy', 'personal_data')}>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'the_company_will_retain_your')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'the_company_will_also_retain')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'transfer_of_your')} accentTitle={siteText('pages/PrivacyPolicy', 'personal_data')}>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'your_information_including_personal_data')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'your_consent_to_this_privacy')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'the_company_will_take_all')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'delete_your')} accentTitle={siteText('pages/PrivacyPolicy', 'personal_data')}>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'you_have_the_right_to')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'our_service_may_give_you')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'you_may_update_amend_or')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'disclosure_of_your')} accentTitle={siteText('pages/PrivacyPolicy', 'personal_data')}>
            <div className="space-y-6">
              <div>
                <h3 className="theme-card-title text-2xl mb-3">{siteText('pages/PrivacyPolicy', 'business_transactions')}</h3>
                <p className="text-sm">{siteText('pages/PrivacyPolicy', 'if_the_company_is_involved')}</p>
              </div>
              <div>
                <h3 className="theme-card-title text-2xl mb-3">{siteText('pages/PrivacyPolicy', 'law_enforcement')}</h3>
                <p className="text-sm">{siteText('pages/PrivacyPolicy', 'under_certain_circumstances_the_company')}</p>
              </div>
              <div>
                <h3 className="theme-card-title text-2xl mb-4">{siteText('pages/PrivacyPolicy', 'other_legal_requirements')}</h3>
                <LegalList
                  items={siteText('pages/PrivacyPolicy', 'list_comply_with_a_legal_obligation')}
                />
              </div>
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'security_of_your')} accentTitle={siteText('pages/PrivacyPolicy', 'personal_data')}>
            <p className="leading-relaxed text-sm">{siteText('pages/PrivacyPolicy', 'the_security_of_your_personal')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'children_s')} accentTitle="Privacy">
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'our_service_does_not_address')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'if_we_become_aware_that')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'if_we_need_to_rely')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'changes_to_this')} accentTitle={siteText('pages/PrivacyPolicy', 'privacy_policy')}>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'we_may_update_our_privacy')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'we_will_let_you_know')}</p>
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'you_are_advised_to_review')}</p>
          </LegalSection>
          <LegalSection title={siteText('pages/PrivacyPolicy', 'contact')} accentTitle="Us">
            <p className="text-sm leading-relaxed">{siteText('pages/PrivacyPolicy', 'if_you_have_any_questions')}</p>
            <LegalList
              items={siteText('pages/PrivacyPolicy', 'list_by_email')}
            />
            <div className="mt-12 p-10 rounded-4xl bg-(--theme-primary) text-white text-center">
              <p className="text-base uppercase tracking-[0.2em] font-bold mb-4 opacity-80">{siteText('pages/PrivacyPolicy', 'final_note')}</p>
              <p className="text-sm font-medium leading-relaxed">{siteText('pages/PrivacyPolicy', 'protecting_your_privacy_is_our')}</p>
            </div>
          </LegalSection>
        </div>
      </div>
    </div>
  </div>
);
