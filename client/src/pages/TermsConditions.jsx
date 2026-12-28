import { LegalLayout, LegalList, LegalSection } from '@/components/legal/Legal.jsx';
export const TermsPage = () => (
  <div className="min-h-screen bg-linear-to-b from-[#f8f4f2] via-[#f3ece8] to-[#ece2dc] text-(--theme-text) pt-12 pb-20 px-2 md:px-12">
    <div className="max-w-7xl mx-auto">
      <div className="rounded-[40px] border border-(--theme-border) bg-white/78 backdrop-blur-xl px-8 py-12 md:px-16 md:py-20 shadow-[0_24px_60px_rgba(90,16,35,0.08)]">
        <LegalLayout title={'Terms &'} accentTitle="Conditions" lastUpdated="March 08, 2025" />
        <div className="space-y-16">
          <LegalSection title="1." accentTitle="Introduction">
            <p className="text-sm leading-relaxed">
              {'Welcome to the Aesthetic Institute of India ("we," "our," "us"). By accessing or using our website '}
              <a href="https://beige-camel-741978.hostingersite.com/" className="text-(--theme-primary) underline">
                https://beige-camel-741978.hostingersite.com/
              </a>
              {
                ' (“Website”), you agree to comply with and be bound by these Terms and Conditions (“Terms”). If you do not agree with these Terms, please do not use our Website.'
              }
            </p>
          </LegalSection>
          <LegalSection title="2. Intellectual" accentTitle="Property Rights">
            <p className="text-sm leading-relaxed">
              All content on this Website, including but not limited to text, graphics, logos, images, videos, and
              course materials, is the property of the Aesthetic Institute of India and is protected by applicable
              intellectual property laws. Unauthorized use of any content may violate copyright, trademark, and other
              laws.
            </p>
          </LegalSection>
          <LegalSection title="3. Use of" accentTitle="Website">
            <div>
              <p className="text-sm mb-4">
                <strong className="text-(--theme-text)">Eligibility:</strong>
                {' Users must be at least 18 years old to access or use our Website.'}
              </p>
              <p className="text-sm mb-4">
                <strong className="text-(--theme-text)">User Conduct:</strong>
                {' You agree not to:'}
              </p>
              <LegalList
                items={[
                  {
                    content: 'Use the Website for any unlawful purpose.',
                  },
                  {
                    content: 'Transmit any harmful code or content.',
                  },
                  {
                    content: 'Attempt to gain unauthorized access to any part of the Website.',
                  },
                ]}
              />
            </div>
          </LegalSection>
          <LegalSection title="4. Course Enrollment" accentTitle="and Payments">
            <div>
              <p className="text-sm mb-4">
                <strong className="text-(--theme-text)">Enrollment:</strong>
                {
                  ' Enrollment in our courses or workshops is subject to availability and acceptance of your application.'
                }
              </p>
              <p className="text-sm">
                <strong className="text-(--theme-text)">Payments:</strong>
                {
                  ' All fees must be paid in full prior to the commencement of the course. We accept payments through upi, banktransfer, cards etc..'
                }
              </p>
            </div>
          </LegalSection>
          <LegalSection title="5." accentTitle="Disclaimers">
            <div>
              <p className="text-sm mb-4">
                <strong className="text-(--theme-text)">Medical Disclaimer:</strong>
                {
                  ' The content provided on this Website is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health providers with any questions you may have regarding a medical condition.'
                }
              </p>
              <p className="text-sm">
                <strong className="text-(--theme-text)">No Guarantees:</strong>
                {
                  ' We do not guarantee that the information on our Website is accurate, complete, or up-to-date. Your use of the Website is at your own risk.'
                }
              </p>
            </div>
          </LegalSection>
          <LegalSection title="6. Limitation" accentTitle="of Liability">
            <p className="text-sm leading-relaxed">
              To the fullest extent permitted by law, the Aesthetic Institute of India shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues,
              whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses,
              resulting from:
            </p>
            <LegalList
              items={[
                {
                  content: 'Your use or inability to use the Website.',
                },
                {
                  content:
                    'Any unauthorized access to or use of our servers and/or any personal information stored therein.',
                },
              ]}
            />
          </LegalSection>
          <LegalSection title="7." accentTitle="Indemnification">
            <p className="text-sm leading-relaxed">
              You agree to indemnify, defend, and hold harmless the Aesthetic Institute of India, its affiliates,
              officers, directors, employees, agents, and licensors from and against any and all claims, liabilities,
              damages, losses, or expenses, including reasonable attorneys' fees and costs, arising out of or in any way
              connected with your access to or use of the Website.
            </p>
          </LegalSection>
          <LegalSection title="8. Changes" accentTitle="to Terms">
            <p className="text-sm leading-relaxed">
              We reserve the right to modify these Terms at any time. Any changes will be effective immediately upon
              posting on the Website. Your continued use of the Website after any such changes constitutes your
              acceptance of the new Terms.
            </p>
          </LegalSection>
          <LegalSection title="9. Governing" accentTitle="Law">
            <p className="text-sm leading-relaxed">
              These Terms are governed by and construed in accordance with the laws of India. Any disputes arising out
              of or related to these Terms shall be subject to the exclusive jurisdiction of the courts located in New
              Delhi, India.
            </p>
          </LegalSection>
          <LegalSection title="10. Contact" accentTitle="Us">
            <p className="text-sm leading-relaxed opacity-80 mb-6">
              If you have any questions about these Terms, please contact us at:
            </p>
            <div className="space-y-4">
              <p className="text-sm">
                <strong className="text-(--theme-text)">Address:</strong>
                {' AE 192, Shalimar Bagh, Delhi 110088'}
              </p>
              <p className="text-sm">
                <strong className="text-(--theme-text)">Email:</strong>{' '}
                <a
                  href="mailto:hellosmilingfaces@gmail.com"
                  className="text-(--theme-primary) underline font-semibold transition-colors hover:text-(--theme-primary-dark)"
                >
                  hellosmilingfaces@gmail.com
                </a>
              </p>
            </div>
            <div className="mt-12 p-10 rounded-4xl bg-(--theme-primary) text-white text-center shadow-[0_20px_40px_rgba(90,16,35,0.15)]">
              <p className="text-base uppercase tracking-[0.2em] font-bold mb-4 opacity-80">Final Note</p>
              <p className="text-sm font-medium leading-relaxed">
                {
                  'By using our services, you acknowledge that you have read and understood these Terms & Conditions. We are committed to providing you with the best experience and clinical mastery.'
                }
              </p>
            </div>
          </LegalSection>
        </div>
      </div>
    </div>
  </div>
);
