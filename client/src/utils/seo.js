// The server writes each page's title and tags into the HTML. This keeps them right as the visitor moves around.
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { API_URL } from '@/config';

const element = (tag, attributes, text) => {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.setAttribute('data-seo', '');
  if (text) node.textContent = text;
  return node;
};

export function useSeo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/seo?path=${encodeURIComponent(pathname)}`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(response.statusText))))
      .then(({ data }) => {
        document.title = data.title;
        document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove());
        document.head.append(
          ...data.tags.map(([tag, attributes]) => element(tag, attributes)),
          ...data.data.map((item) => element('script', { type: 'application/ld+json' }, JSON.stringify(item))),
        );
      })
      // Leaving the previous page's tags is harmless, so a failed request is ignored
      .catch(() => {});
    return () => controller.abort();
  }, [pathname]);
}
