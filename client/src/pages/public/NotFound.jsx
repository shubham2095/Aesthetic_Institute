import { Link } from 'react-router';

export const NotFoundPage = () => (
  <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 px-6 text-center">
    <h1 className="theme-heading text-4xl md:text-6xl">Page not found</h1>
    <p className="max-w-md text-gray-600">The page you are looking for does not exist or has moved.</p>
    <div className="flex flex-wrap justify-center gap-3">
      <Link to="/" className="rounded-md bg-[var(--theme-primary)] px-6 py-3 text-sm font-bold text-white">
        Go to home
      </Link>
      <Link to="/courses" className="rounded-md border border-[var(--theme-primary)] px-6 py-3 text-sm font-bold text-[var(--theme-primary)]">
        View courses
      </Link>
    </div>
  </main>
);
