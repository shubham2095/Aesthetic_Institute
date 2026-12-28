import { createBrowserRouter } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { DashboardLayout } from "./components/DashboardLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { CoursesPage } from "./pages/CoursesPage";
import { ConferenceDataPage } from "./pages/ConferenceDataPage";
import { TestimonialsPage } from "./pages/TestimonialsPage";
import { AlumniPage } from "./pages/AlumniPage";
import { BlogsPage } from "./pages/BlogsPage";
import { HeroSettingsPage } from "./pages/HeroSettingsPage";
import { InquiryPage } from "./pages/InquiryPage";
import { FacconInquiryPage } from "./pages/FacconInquiryPage";
import { SettingsPage } from "./pages/SettingsPage";
import { EnrollmentPage } from "./pages/EnrollmentPage";
import { PaymentsPage } from "./pages/PaymentsPage";
import { CertificatesPage } from "./pages/CertificatesPage";

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "courses",
        element: <CoursesPage />,
      },
      {
        path: "conference-data",
        element: <ConferenceDataPage />,
      },
      {
        path: "testimonials",
        element: <TestimonialsPage />,
      },
      {
        path: "alumni",
        element: <AlumniPage />,
      },
      {
        path: "certificates",
        element: <CertificatesPage />,
      },
      {
        path: "blogs",
        element: <BlogsPage />,
      },
      {
        path: "hero-section",
        element: <HeroSettingsPage />,
      },
      {
        path: "inquiries",
        element: <InquiryPage />,
      },
      {
        path: "faccon-inquiries",
        element: <FacconInquiryPage />,
      },
      {
        path: "enrollments",
        element: <EnrollmentPage />,
      },
      {
        path: "payments",
        element: <PaymentsPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
    ],
  },
], { basename: '/admin' });
