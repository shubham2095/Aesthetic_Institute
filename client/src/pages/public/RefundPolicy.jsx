import { LegalLayout, LegalList, LegalSection } from '@/components/public/legal/Legal.jsx';
import { siteText, withExtras } from '@/context/content.js';
export const RefundPolicyPage = () => (
  <div className="min-h-screen bg-linear-to-b from-[#f8f4f2] via-[#f3ece8] to-[#ece2dc] text-(--theme-text) pt-12 pb-20 px-2 md:px-12">
    <div className="max-w-7xl mx-auto">
      <div className="rounded-[40px] border border-(--theme-border) bg-white/78 backdrop-blur-xl px-8 py-12 md:px-16 md:py-20 shadow-[0_24px_60px_rgba(90,16,35,0.08)]">
        <LegalLayout title={siteText('pages/RefundPolicy', 'refund')} accentTitle={siteText('pages/RefundPolicy', 'cancellation_policy')} lastUpdated="March 08, 2025" />
        <div className="space-y-16">
          <LegalSection>
            <p className="text-sm leading-relaxed mb-6">
              {siteText('pages/RefundPolicy', 'at_aesthetic_institute_india_we')}{' '}
              <strong className="text-(--theme-primary)">{siteText('pages/RefundPolicy', 'no_refund_policy')}</strong>.
            </p>
          </LegalSection>
          <LegalSection title={siteText('pages/RefundPolicy', 'course_enrollment')} accentTitle={siteText('pages/RefundPolicy', 'refund_policy')}>
            <div className="space-y-8">
              <div>
                <h3 className="theme-card-title text-xl mb-3 flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-(--theme-primary) text-white text-xs flex items-center justify-center shrink-0 mt-0.5">{siteText('pages/RefundPolicy', '1')}</span>{siteText('pages/RefundPolicy', 'no_refunds')}</h3>
                <p className="text-sm ml-9">
                  {siteText('pages/RefundPolicy', 'all_course_fees_are')}{' '}
                  <strong className="text-(--theme-text)">{siteText('pages/RefundPolicy', 'non_refundable')}</strong>
                  {' '}{siteText('pages/RefundPolicy', 'once_the_registration_is_confirmed')}
                </p>
              </div>
              <div>
                <h3 className="theme-card-title text-xl mb-3 flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-(--theme-primary) text-white text-xs flex items-center justify-center shrink-0 mt-0.5">{siteText('pages/RefundPolicy', '2')}</span>{siteText('pages/RefundPolicy', 'batch_transfer_option')}</h3>
                <p className="text-sm ml-9">{siteText('pages/RefundPolicy', 'if_a_student_is_unable')}</p>
              </div>
              <div>
                <h3 className="theme-card-title text-xl mb-3 flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-(--theme-primary) text-white text-xs flex items-center justify-center shrink-0 mt-0.5">{siteText('pages/RefundPolicy', '3')}</span>{siteText('pages/RefundPolicy', 'course_cancellation_by_aesthetic_institu')}</h3>
                <div className="ml-9 space-y-4">
                  <p className="text-sm">{siteText('pages/RefundPolicy', 'we_reserve_the_right_to')}</p>
                  <LegalList
                    items={withExtras(siteText('pages/RefundPolicy', 'list_items'), [{ content: (
                          <>
                            {'In case of cancellation, students will be offered a '}
                            <strong className="text-(--theme-text)">full refund within 7 working days</strong>
                            {' from the date of cancellation.'}
                          </>
                        ) }, {  }])}
                  />
                </div>
              </div>
              <div>
                <h3 className="theme-card-title text-xl mb-3 flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-(--theme-primary) text-white text-xs flex items-center justify-center shrink-0 mt-0.5">{siteText('pages/RefundPolicy', '4')}</span>{siteText('pages/RefundPolicy', 'disciplinary_actions')}</h3>
                <p className="text-sm ml-9">{siteText('pages/RefundPolicy', 'aesthetic_institute_india_reserves_the')}</p>
              </div>
            </div>
          </LegalSection>
          <LegalSection title={siteText('pages/RefundPolicy', 'final')} accentTitle="Agreement">
            <p className="text-sm leading-relaxed mb-6">{siteText('pages/RefundPolicy', 'for_any_inquiries_regarding_batch')}</p>
            <div className="mt-12 p-10 rounded-4xl bg-(--theme-primary) text-white text-center shadow-[0_20px_40px_rgba(90,16,35,0.15)]">
              <p className="text-base uppercase tracking-[0.2em] font-bold mb-4 opacity-80">{siteText('pages/RefundPolicy', 'policy_statement')}</p>
              <p className="text-sm font-medium leading-relaxed">{siteText('pages/RefundPolicy', 'these_policies_apply_to_all')}</p>
            </div>
          </LegalSection>
        </div>
      </div>
    </div>
  </div>
);
