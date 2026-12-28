import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import { Toaster } from 'sonner';
import { AuthProvider } from '@/context/AuthContext';
import { router } from '@/layouts/adminRoutes';
import './styles/admin/index.css';

export const renderAdmin = (element) => {
  document.title = 'Admin | Aesthetic Institute of India';
  createRoot(element).render(
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </AuthProvider>,
  );
};
