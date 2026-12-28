import { setBoot } from '@/context/content.js';

const root = document.getElementById('root');

// The admin panel and the website are one app, but each downloads only its own code and styles
if (/^\/admin(\/|$)/.test(window.location.pathname)) {
  import('./admin.jsx').then(({ renderAdmin }) => renderAdmin(root));
} else {
  fetch('/api/public/bootstrap')
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.statusText))))
    .then(async ({ data }) => {
      setBoot(data);
      // Imported only now: pages read their content as soon as they are loaded
      const { renderSite } = await import('./site.jsx');
      renderSite(root);
    })
    .catch((error) => {
      console.error(error);
      root.textContent = 'The website could not be loaded. Please try again in a moment.';
    });
}
