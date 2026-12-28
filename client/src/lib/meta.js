export function swapMeta(e, r, i = false) {
  const l = i ? 'property' : 'name';
  let c = document.querySelector(`meta[${l}="${e}"]`);
  c || ((c = document.createElement('meta')), c.setAttribute(l, e), document.head.appendChild(c));
  const d = c.getAttribute('content');
  c.setAttribute('content', r);
  return d;
}
export const courseSchema = (e, r) => ({
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: e.title,
  description: e.seoDescription,
  url: r,
  provider: {
    '@type': 'EducationalOrganization',
    name: 'Aesthetic Institute of India',
    url: 'https://aestheticinstituteindia.com',
  },
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'onsite',
    name: `${e.title}, ${e.dates}`,
    location: {
      '@type': 'Place',
      name: 'Aesthetic Institute of India',
      address: 'AE-192, Shalimar Bagh, Delhi-110088',
    },
  },
});
