import { AboutHero } from '@/components/public/about/AboutHero.jsx';
import { Affiliations } from '@/components/public/about/Affiliations.jsx';
import { Benchmarks } from '@/components/public/about/Benchmarks.jsx';
import { CorePurpose } from '@/components/public/about/CorePurpose.jsx';
import { Gallery } from '@/components/public/about/Gallery.jsx';
import { Journey } from '@/components/public/about/Journey.jsx';
import { Outreach } from '@/components/public/about/Outreach.jsx';
import { StudentVoices } from '@/components/public/StudentVoices.jsx';
export const AboutPage = () => (
  <div className="bg-(--theme-bg) overflow-x-hidden w-full">
    <AboutHero />
    <CorePurpose />
    <Benchmarks />
    <Affiliations />
    <Journey />
    <Gallery />
    <StudentVoices />
    <Outreach />
  </div>
);
