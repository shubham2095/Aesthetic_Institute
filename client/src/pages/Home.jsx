import { AboutSection } from '@/components/home/AboutSection.jsx';
import { CredentialsSection } from '@/components/CredentialsSection.jsx';
import { HeroSlider } from '@/components/home/HeroSlider.jsx';
import { JournalSection } from '@/components/home/JournalSection.jsx';
import { MilestonesSection } from '@/components/home/MilestonesSection.jsx';
import { ProgramsSection } from '@/components/home/ProgramsSection.jsx';
import { SpotlightReels } from '@/components/SpotlightReels.jsx';
import { StrengthsSection } from '@/components/home/StrengthsSection.jsx';
import { StudentVoices } from '@/components/StudentVoices.jsx';
import { WhyChooseUs } from '@/components/WhyChooseUs.jsx';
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
