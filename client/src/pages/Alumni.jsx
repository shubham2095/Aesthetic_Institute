import { Gallery } from '@/components/about/Gallery.jsx';
import { INQUIRY_HIGHLIGHTS, InquiryForm } from '@/components/contact/InquiryForm.jsx';
import { PageHero } from '@/components/PageHero.jsx';
import { SpotlightReels } from '@/components/SpotlightReels.jsx';
export const AlumniPage = () => (
  <div className="bg-(--theme-bg) overflow-x-hidden w-full">
    <PageHero
      eyebrow="Alumni"
      title="Alumni"
      accent="Network"
      description="Our graduates are now leading aesthetic professionals across India and beyond, trained with clinical precision and a passion for transformative care."
      highlights={INQUIRY_HIGHLIGHTS}
    />
    <SpotlightReels endpoint="alumni" />
    <Gallery />
    <InquiryForm />
  </div>
);
