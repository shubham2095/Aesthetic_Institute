import { createBrowserRouter, Navigate } from "react-router";
import { LoginPage } from "@/pages/admin/LoginPage";
import { DashboardLayout } from "@/layouts/AdminLayout";
import { DashboardPage } from "@/pages/admin/DashboardPage";
import { CoursesPage } from "@/pages/admin/CoursesPage";
import { ConferenceDataPage } from "@/pages/admin/ConferenceDataPage";
import { TestimonialsPage } from "@/pages/admin/TestimonialsPage";
import { AlumniPage } from "@/pages/admin/AlumniPage";
import { BlogsPage } from "@/pages/admin/BlogsPage";
import { HeroSettingsPage } from "@/pages/admin/HeroSettingsPage";
import { InquiryPage } from "@/pages/admin/InquiryPage";
import { FacconInquiryPage } from "@/pages/admin/FacconInquiryPage";
import { WebsiteContentPage } from '@/pages/admin/WebsiteContentPage';
import { SettingsPage } from "@/pages/admin/SettingsPage";
import { EnrollmentPage } from "@/pages/admin/EnrollmentPage";
import { CertificatesPage } from "@/pages/admin/CertificatesPage";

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
        path: 'website-content',
        element: <WebsiteContentPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
], { basename: '/admin' });
