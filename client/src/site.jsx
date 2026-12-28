import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/scrollbar';
import App from './App.jsx';
import { EnrollModalProvider } from '@/context/EnrollModal.jsx';
import './styles/site.css';

export const renderSite = (element) =>
  createRoot(element).render(
    <StrictMode>
      <BrowserRouter>
        <EnrollModalProvider>
          <App />
        </EnrollModalProvider>
      </BrowserRouter>
    </StrictMode>,
  );
