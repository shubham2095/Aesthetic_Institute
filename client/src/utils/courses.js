import { API_URL, ASSET_URL } from '@/config';
import { getBoot } from '@/context/content.js';
export const slugify = (e) =>
  String(e ?? '')
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
export const resolveLocalImage = (e) =>
  !e || typeof e != 'string'
    ? '/uploads/home1/logo.webp'
    : e.startsWith('http://') || e.startsWith('https://') || e.startsWith('/')
      ? e
      : e.startsWith('images/')
        ? '/uploads/home1/logo.webp'
        : `/${e}`;
export const resolveImage = (e) => {
  if (!e || typeof e != 'string') return '/uploads/home1/logo.webp';
  const r = e.trim();
  return r
    ? r.startsWith('http://') || r.startsWith('https://') || r.startsWith('data:image')
      ? r
      : `${ASSET_URL}${r.startsWith('/') ? '' : '/'}${r}`
    : '/uploads/home1/logo.webp';
};
export const toList = (e) =>
  Array.isArray(e)
    ? e
        .filter(Boolean)
        .map((item) => String(item).trim())
        .filter(Boolean)
    : typeof e != 'string'
      ? []
      : e
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean);
export const normalizeCourse = (e) => {
  const r = e?.title || e?.course_name || '';
  const l = (
    Array.isArray(e?.curriculumTopics) ? e.curriculumTopics : Array.isArray(e?.curriculum) ? e.curriculum : []
  ).map((item) => ({
    title: item?.title || '',
    image: resolveImage(item?.image),
    subTopics: Array.isArray(item?.subTopics)
      ? item.subTopics
          .filter(Boolean)
          .map((item2) => String(item2).trim())
          .filter(Boolean)
      : [],
  }));
  const c =
    resolveImage(e?.coverImage || e?.cardImage || e?.image || e?.cover_image || '') ||
    l?.[0]?.image ||
    '/uploads/home1/logo.webp';
  const u =
    [toList(e?.whoCanApply), toList(e?.eligible), toList(e?.eligibleShort)].find((item) => item.length > 0) || [];
  return {
    _id: e?._id || '',
    course_name: r,
    slug: e?.slug || slugify(r),
    subTitle: e?.subTitle || e?.subtitle || '',
    parentCourse: e?.parentCourse || e?.parent_course || '',
    isMfaCourse: !!(e?.isMfaCourse || e?.parentCourse === 'MFA Course'),
    isParentCourse: !!e?.isParentCourse,
    badge: e?.badge || '',
    certificateBadge: e?.certificateBadge || '',
    dates: e?.dates || e?.batchDates || '',
    location: e?.location || '',
    duration: e?.duration || '',
    mode: e?.mode || '',
    fee: e?.fee || '',
    eligible: u,
    curriculum: l,
    coverImage: c,
    subCourses: Array.isArray(e?.subCourses) ? e.subCourses : [],
  };
};
// Loaded before the first page is drawn (see main.jsx)
export const COURSES = getBoot()
  .courses.map(normalizeCourse)
  .filter((course) => course.course_name);

export const loadCourses = async () => COURSES;
