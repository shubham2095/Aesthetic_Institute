import { LegalLayout, LegalList, LegalSection } from '@/components/legal/Legal.jsx';
export const RefundPolicyPage = () => (
  <div className="min-h-screen bg-linear-to-b from-[#f8f4f2] via-[#f3ece8] to-[#ece2dc] text-(--theme-text) pt-12 pb-20 px-2 md:px-12">
    <div className="max-w-7xl mx-auto">
      <div className="rounded-[40px] border border-(--theme-border) bg-white/78 backdrop-blur-xl px-8 py-12 md:px-16 md:py-20 shadow-[0_24px_60px_rgba(90,16,35,0.08)]">
        <LegalLayout title={'Refund &'} accentTitle="Cancellation Policy" lastUpdated="March 08, 2025" />
        <div className="space-y-16">
          <LegalSection>
            <p className="text-sm leading-relaxed mb-6">
              {
                'At Aesthetic Institute India, we are committed to providing high quality aesthetic courses with limited seat availability. To ensure the best learning experience for all our students, we follow a strict '
              }
              <strong className="text-(--theme-primary)">No Refund Policy</strong>.
            </p>
          </LegalSection>
          <LegalSection title={'Course Enrollment &'} accentTitle="Refund Policy">
            <div className="space-y-8">
              <div>
                <h3 className="theme-card-title text-xl mb-3 flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-(--theme-primary) text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  No Refunds
                </h3>
                <p className="text-sm ml-9">
                  {'All course fees are '}
                  <strong className="text-(--theme-text)">non-refundable</strong>
                  {
                    ' once the registration is confirmed. As each course has limited seats, we do not offer refunds under any circumstances.'
                  }
                </p>
              </div>
              <div>
                <h3 className="theme-card-title text-xl mb-3 flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-(--theme-primary) text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  Batch Transfer Option
                </h3>
                <p className="text-sm ml-9">
                  If a student is unable to attend their enrolled batch, they may request to transfer to a future batch
                  of the same course, subject to availability.
                </p>
              </div>
              <div>
                <h3 className="theme-card-title text-xl mb-3 flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-(--theme-primary) text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  Course Cancellation by Aesthetic Institute India
                </h3>
                <div className="ml-9 space-y-4">
                  <p className="text-sm">
                    We reserve the right to cancel or postpone any course due to low enrollment, unforeseen
                    circumstances, or any operational challenges.
                  </p>
                  <LegalList
                    items={[
                      {
                        content: (
                          <>
                            {'In case of cancellation, students will be offered a '}
                            <strong className="text-(--theme-text)">full refund within 7 working days</strong>
                            {' from the date of cancellation.'}
                          </>
                        ),
                      },
                      {
                        content:
                          'Refunds for online payments will be processed to the original payment account, while cash payments must be collected from our institute.',
                      },
                    ]}
                  />
                </div>
              </div>
              <div>
                <h3 className="theme-card-title text-xl mb-3 flex items-start gap-3">
                  <span className="h-6 w-6 rounded-full bg-(--theme-primary) text-white text-xs flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  Disciplinary Actions
                </h3>
                <p className="text-sm ml-9">
                  Aesthetic Institute India reserves the right to cancel the registration of any student without a
                  refund if their conduct disrupts the learning environment or violates institute policies.
                </p>
              </div>
            </div>
          </LegalSection>
          <LegalSection title="Final" accentTitle="Agreement">
            <p className="text-sm leading-relaxed mb-6">
              For any inquiries regarding batch transfers or course rescheduling, please contact our support team.
            </p>
            <div className="mt-12 p-10 rounded-4xl bg-(--theme-primary) text-white text-center shadow-[0_20px_40px_rgba(90,16,35,0.15)]">
              <p className="text-base uppercase tracking-[0.2em] font-bold mb-4 opacity-80">Policy Statement</p>
              <p className="text-sm font-medium leading-relaxed">
                These policies apply to all Aesthetic Institute India courses unless stated otherwise in specific course
                materials. By enrolling, you agree to these terms.
              </p>
            </div>
          </LegalSection>
        </div>
      </div>
    </div>
  </div>
);
