import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router';
import { FloatingActions } from '@/components/public/layout/FloatingActions.jsx';
import { Footer } from '@/components/public/layout/Footer.jsx';
import { Header } from '@/components/public/layout/Header.jsx';
import { ScrollToTop } from '@/components/public/layout/ScrollToTop.jsx';
import { PROGRAMMES } from '@/data/programmes.js';
import { COURSES } from '@/utils/courses.js';
import { useSeo } from '@/utils/seo.js';

const programmeSlugs = PROGRAMMES.map((programme) => programme.slug);

export function PublicLayout() {
  const { pathname } = useLocation();
  useSeo();
  // FACCON and programme pages have their own header and footer
  const isStandalone = pathname.startsWith('/faccon2') || programmeSlugs.includes(pathname.replace(/\/+$/, ''));

  return (
    <>
      <ScrollToTop />
      <FloatingActions />
      {!isStandalone && <Header dynamicCourses={COURSES} />}
      <Suspense fallback={<div className="min-h-screen" />}>
        <Outlet />
      </Suspense>
      {!isStandalone && <Footer />}
    </>
  );
}
