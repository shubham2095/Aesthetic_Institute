import { Advantage } from '@/components/mastership/Advantage.jsx';
import { BatchDetails } from '@/components/mastership/BatchDetails.jsx';
import { CurriculumHighlights } from '@/components/mastership/Curriculum.jsx';
import { ExploreMore } from '@/components/mastership/ExploreMore.jsx';
import { MastershipFaq } from '@/components/mastership/Faq.jsx';
import { MastershipHero } from '@/components/mastership/MastershipHero.jsx';
import { Overview } from '@/components/mastership/Overview.jsx';
import { QuoteForm } from '@/components/mastership/QuoteForm.jsx';
import { Syllabus } from '@/components/mastership/Syllabus.jsx';
import { useEffect } from 'react';
export const CoursesDetailsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div>
      <MastershipHero />
      <Overview />
      <Advantage />
      <Syllabus />
      <CurriculumHighlights />
      <QuoteForm />
      <ExploreMore />
      <MastershipFaq />
      <BatchDetails />
    </div>
  );
};
