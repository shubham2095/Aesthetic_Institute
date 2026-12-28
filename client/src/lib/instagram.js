export let instagramScript = null;
export const loadInstagramScript = () =>
  window.instgrm
    ? Promise.resolve()
    : instagramScript ||
      ((instagramScript = new Promise((e) => {
        const r = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
        if (r) {
          r.addEventListener('load', e, {
            once: true,
          });
          return;
        }
        const i = document.createElement('script');
        i.src = 'https://www.instagram.com/embed.js';
        i.async = true;
        i.onload = e;
        document.body.appendChild(i);
      })),
      instagramScript);
