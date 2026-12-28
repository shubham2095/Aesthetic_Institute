import { AboutSection } from '@/components/public/home/AboutSection.jsx';
import { CredentialsSection } from '@/components/public/CredentialsSection.jsx';
import { HeroSlider } from '@/components/public/home/HeroSlider.jsx';
import { JournalSection } from '@/components/public/home/JournalSection.jsx';
import { MilestonesSection } from '@/components/public/home/MilestonesSection.jsx';
import { ProgramsSection } from '@/components/public/home/ProgramsSection.jsx';
import { SpotlightReels } from '@/components/public/SpotlightReels.jsx';
import { StrengthsSection } from '@/components/public/home/StrengthsSection.jsx';
import { StudentVoices } from '@/components/public/StudentVoices.jsx';
import { WhyChooseUs } from '@/components/public/WhyChooseUs.jsx';
export const HomePage = ({ coursesData }) => (
  <div className="bg-(--theme-bg) overflow-x-hidden w-full">
    <HeroSlider />
    <AboutSection />
    <WhyChooseUs />
    <StrengthsSection />
    <ProgramsSection coursesData={coursesData} />
    <CredentialsSection />
    <MilestonesSection />
    <JournalSection />
    <StudentVoices />
    <SpotlightReels endpoint="alumni" limit={3} viewMoreHref="/alumni" />
  </div>
);
