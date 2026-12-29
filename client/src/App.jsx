import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router';
import { PROGRAMMES } from '@/data/programmes.js';
import { PublicLayout } from '@/layouts/PublicLayout.jsx';
import { HomePage } from '@/pages/public/Home.jsx';
import { COURSES } from '@/utils/courses.js';

// Each page is downloaded only when it is first opened
const lazyPage = (load, name) => lazy(() => load().then((module) => ({ default: module[name] })));
const AboutPage = lazyPage(() => import('@/pages/public/About.jsx'), 'AboutPage');
const AlumniPage = lazyPage(() => import('@/pages/public/Alumni.jsx'), 'AlumniPage');
const BlogDetailPage = lazyPage(() => import('@/pages/public/BlogDetail.jsx'), 'BlogDetailPage');
const BlogsPage = lazyPage(() => import('@/pages/public/Blogs.jsx'), 'BlogsPage');
const CareersPage = lazyPage(() => import('@/pages/public/Careers.jsx'), 'CareersPage');
const ContactPage = lazyPage(() => import('@/pages/public/Contact.jsx'), 'ContactPage');
const CourseDetailPage = lazyPage(() => import('@/pages/public/CourseDetail.jsx'), 'CourseDetailPage');
const CoursesPage = lazyPage(() => import('@/pages/public/Courses.jsx'), 'CoursesPage');
const CoursesDetailsPage = lazyPage(() => import('@/pages/public/CoursesDetails.jsx'), 'CoursesDetailsPage');
const FacconPage = lazyPage(() => import('@/pages/public/Faccon.jsx'), 'FacconPage');
const PrivacyPolicyPage = lazyPage(() => import('@/pages/public/PrivacyPolicy.jsx'), 'PrivacyPolicyPage');
const ProgrammePage = lazyPage(() => import('@/pages/public/Programme.jsx'), 'ProgrammePage');
const RefundPolicyPage = lazyPage(() => import('@/pages/public/RefundPolicy.jsx'), 'RefundPolicyPage');
const TeamPage = lazyPage(() => import('@/pages/public/Team.jsx'), 'TeamPage');
const TermsPage = lazyPage(() => import('@/pages/public/TermsConditions.jsx'), 'TermsPage');
const TestimonialsPage = lazyPage(() => import('@/pages/public/Testimonials.jsx'), 'TestimonialsPage');
const VerifyCertificatePage = lazyPage(() => import('@/pages/public/VerifyCertificate.jsx'), 'VerifyCertificatePage');

const NotFoundPage = lazy(() => import('./pages/public/NotFound.jsx').then((m) => ({ default: m.NotFoundPage })));

export default function App() {
  return (
        <Routes>
          <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage coursesData={COURSES} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/courses" element={<CoursesPage coursesData={COURSES} />} />
          <Route path="/courses-details" element={<CoursesDetailsPage />} />
          <Route
            path="/courses/:courseSlug"
            element={<CourseDetailPage coursesData={COURSES}  />}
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


          <Route path="/verify-certificate" element={<VerifyCertificatePage />} />
          <Route path="/cart" element={<Navigate to="/courses" replace />} />
          <Route path="/checkout" element={<Navigate to="/courses" replace />} />
          <Route path="/mastership-2026" element={<Navigate to="/courses" replace />} />
          {PROGRAMMES.filter((programme) => programme.slug).map((programme) => (
            <Route key={programme.id} path={programme.slug} element={<ProgrammePage programmeId={programme.id} />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
  );
}
