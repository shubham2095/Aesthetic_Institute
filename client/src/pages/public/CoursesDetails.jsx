import { Advantage } from '@/components/public/mastership/Advantage.jsx';
import { BatchDetails } from '@/components/public/mastership/BatchDetails.jsx';
import { CurriculumHighlights } from '@/components/public/mastership/Curriculum.jsx';
import { ExploreMore } from '@/components/public/mastership/ExploreMore.jsx';
import { MastershipFaq } from '@/components/public/mastership/Faq.jsx';
import { MastershipHero } from '@/components/public/mastership/MastershipHero.jsx';
import { Overview } from '@/components/public/mastership/Overview.jsx';
import { QuoteForm } from '@/components/public/mastership/QuoteForm.jsx';
import { Syllabus } from '@/components/public/mastership/Syllabus.jsx';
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
