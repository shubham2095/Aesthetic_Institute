import { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { FloatingActions } from '@/components/layout/FloatingActions.jsx';
import { Footer } from '@/components/layout/Footer.jsx';
import { Header } from '@/components/layout/Header.jsx';
import { ScrollToTop } from '@/components/layout/ScrollToTop.jsx';
import { PaymentStatusPopup } from '@/components/PaymentStatusPopup.jsx';
import { FALLBACK_COURSES } from '@/data/courses.js';
import { PROGRAMMES } from '@/data/programmes.js';
import { loadCourses } from '@/lib/courses.js';
import { HomePage } from '@/pages/Home.jsx';

// Each page is downloaded only when it is first opened
const lazyPage = (load, name) => lazy(() => load().then((module) => ({ default: module[name] })));
const AboutPage = lazyPage(() => import('@/pages/About.jsx'), 'AboutPage');
const AlumniPage = lazyPage(() => import('@/pages/Alumni.jsx'), 'AlumniPage');
const BlogDetailPage = lazyPage(() => import('@/pages/BlogDetail.jsx'), 'BlogDetailPage');
const BlogsPage = lazyPage(() => import('@/pages/Blogs.jsx'), 'BlogsPage');
const CareersPage = lazyPage(() => import('@/pages/Careers.jsx'), 'CareersPage');
const CartPage = lazyPage(() => import('@/pages/Cart.jsx'), 'CartPage');
const CheckoutPage = lazyPage(() => import('@/pages/Checkout.jsx'), 'CheckoutPage');
const ContactPage = lazyPage(() => import('@/pages/Contact.jsx'), 'ContactPage');
const CourseDetailPage = lazyPage(() => import('@/pages/CourseDetail.jsx'), 'CourseDetailPage');
const CoursesPage = lazyPage(() => import('@/pages/Courses.jsx'), 'CoursesPage');
const CoursesDetailsPage = lazyPage(() => import('@/pages/CoursesDetails.jsx'), 'CoursesDetailsPage');
const FacconPage = lazyPage(() => import('@/pages/Faccon.jsx'), 'FacconPage');
const PaymentResultPage = lazyPage(() => import('@/pages/PaymentResult.jsx'), 'PaymentResultPage');
const PrivacyPolicyPage = lazyPage(() => import('@/pages/PrivacyPolicy.jsx'), 'PrivacyPolicyPage');
const ProgrammePage = lazyPage(() => import('@/pages/Programme.jsx'), 'ProgrammePage');
const RefundPolicyPage = lazyPage(() => import('@/pages/RefundPolicy.jsx'), 'RefundPolicyPage');
const TeamPage = lazyPage(() => import('@/pages/Team.jsx'), 'TeamPage');
const TermsPage = lazyPage(() => import('@/pages/TermsConditions.jsx'), 'TermsPage');
const TestimonialsPage = lazyPage(() => import('@/pages/Testimonials.jsx'), 'TestimonialsPage');
const VerifyCertificatePage = lazyPage(() => import('@/pages/VerifyCertificate.jsx'), 'VerifyCertificatePage');

const programmeSlugs = PROGRAMMES.map((programme) => programme.slug);

const useCourses = () => {
  const [courses, setCourses] = useState(FALLBACK_COURSES);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    loadCourses()
      .then((list) => active && setCourses(list))
      .catch((err) => active && setError(err?.message || 'Unable to load courses right now.'))
      .finally(() => active && setIsLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return { courses, isLoading, error };
};

export default function App() {
  const { pathname } = useLocation();
  const { courses, isLoading, error } = useCourses();

  // FACCON and programme pages have their own header and footer
  const isStandalone = pathname.startsWith('/faccon2') || programmeSlugs.includes(pathname.replace(/\/+$/, ''));

  return (
    <>
      <ScrollToTop />
      <FloatingActions />
      <PaymentStatusPopup />
      {!isStandalone && <Header dynamicCourses={courses} />}
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<HomePage coursesData={courses} />} />
          <Route path="/payment-status" element={<HomePage coursesData={courses} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/courses" element={<CoursesPage coursesData={courses} />} />
          <Route path="/courses-details" element={<CoursesDetailsPage />} />
          <Route
            path="/courses/:courseSlug"
            element={<CourseDetailPage coursesData={courses} coursesLoading={isLoading} coursesError={error} />}
          />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogDetailPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/faccon26" element={<FacconPage />} />
          <Route path="/faccon27" element={<FacconPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-conditions" element={<TermsPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment-result/:txnNo" element={<PaymentResultPage />} />
          <Route path="/verify-certificate" element={<VerifyCertificatePage />} />
          <Route path="/mastership-2026" element={<Navigate to="/courses" replace />} />
          {PROGRAMMES.map((programme) => (
            <Route key={programme.id} path={programme.slug} element={<ProgrammePage programmeId={programme.id} />} />
          ))}
        </Routes>
      </Suspense>
      {!isStandalone && <Footer />}
    </>
  );
}
