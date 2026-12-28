import { AboutHero } from '@/components/about/AboutHero.jsx';
import { Affiliations } from '@/components/about/Affiliations.jsx';
import { Benchmarks } from '@/components/about/Benchmarks.jsx';
import { CorePurpose } from '@/components/about/CorePurpose.jsx';
import { Gallery } from '@/components/about/Gallery.jsx';
import { Journey } from '@/components/about/Journey.jsx';
import { Outreach } from '@/components/about/Outreach.jsx';
import { StudentVoices } from '@/components/StudentVoices.jsx';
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
