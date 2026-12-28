import { Gallery } from '@/components/public/about/Gallery.jsx';
import { INQUIRY_HIGHLIGHTS, InquiryForm } from '@/components/public/contact/InquiryForm.jsx';
import { PageHero } from '@/components/public/PageHero.jsx';
import { SpotlightReels } from '@/components/public/SpotlightReels.jsx';
import { siteText } from '@/context/content.js';
export const AlumniPage = () => (
  <div className="bg-(--theme-bg) overflow-x-hidden w-full">
    <PageHero
      eyebrow={siteText('pages/Alumni', 'alumni')}
      title={siteText('pages/Alumni', 'alumni')}
      accent="Network"
      description={siteText('pages/Alumni', 'our_graduates_are_now_leading')}
      highlights={INQUIRY_HIGHLIGHTS}
    />
    <SpotlightReels endpoint="alumni" />
    <Gallery />
    <InquiryForm />
  </div>
);
