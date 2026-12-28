import { API_URL, ASSET_URL } from '@/config';
export function formatEventDates(e) {
  if (!e?.length) return '';
  const r = {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  };
  const i = new Date(e[0]);
  const l = new Date(e[e.length - 1]);
  return Number.isNaN(i.getTime()) || Number.isNaN(l.getTime())
    ? ''
    : e.length === 1
      ? i.toLocaleDateString('en-IN', r)
      : `${i.toLocaleDateString('en-IN', {
          month: 'long',
          day: 'numeric',
        })} – ${l.toLocaleDateString('en-IN', r)}`;
}
export function formatEventDate(e) {
  if (!e) return '';
  const r = new Date(e);
  return Number.isNaN(r.getTime())
    ? String(e)
    : r.toLocaleDateString('en-IN', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
}
export const FALLBACK_LOGO = '/uploads/home1/logo.webp';
export function resolveFacconImage(e) {
  if (!e || typeof e != 'string') return '';
  const r = e.trim();
  return r
    ? r.startsWith('http://') || r.startsWith('https://')
      ? r
      : `${ASSET_URL}${r.startsWith('/') ? '' : '/'}${r}`
    : '';
}
export function resolveShareImage(e, r) {
  const i = r || (typeof window < 'u' ? window.location.origin : '');
  const l = e || FALLBACK_LOGO;
  return l.startsWith('http://') || l.startsWith('https://')
    ? l
    : l.startsWith('/uploads') || l.startsWith('/static')
      ? `${ASSET_URL}${l}`
      : `${i}${l.startsWith('/') ? l : `/${l}`}`;
}
export function unwrapConference(e) {
  return !e || typeof e != 'object'
    ? null
    : e.data && typeof e.data == 'object' && e.data.conference
      ? e.data
      : e.conference && e.hero
        ? e
        : null;
}
export function normalizeConference(e) {
  if (!e || typeof e != 'object') return null;
  const { _id, __v, createdAt, updatedAt, ...d } = e;
  const u = {
    short_name: '',
    full_name: '',
    description: '',
    hosted_by: '',
    about: '',
    vision: '',
    ...(d.conference && typeof d.conference == 'object' ? d.conference : {}),
  };
  const p = {
    edition: 'FACCON 2027',
    headline: '',
    tagline: '',
    venue_display: '',
    venue_detail: '',
    follow_cta: '',
    ...(d.hero && typeof d.hero == 'object' ? d.hero : {}),
  };
  if (p.edition) {
    p.edition = p.edition.replace(/2026/g, '2027');
  }
  if (p.headline) {
    p.headline = p.headline.replace(/2026/g, '2027');
  }
  const h = {
    attendees: '',
    speakers: '',
    brands: '',
    cde_points: '',
    ...(d.stats && typeof d.stats == 'object' ? d.stats : {}),
  };
  const x =
    d.event_2027 && typeof d.event_2027 == 'object'
      ? d.event_2027
      : d.event_2026 && typeof d.event_2026 == 'object'
        ? d.event_2026
        : {};
  const g = (_) => typeof _ == 'string' && _.startsWith('2026');
  const v =
    Array.isArray(x.dates) && x.dates.length > 0 && !x.dates.some(g)
      ? x.dates
      : ['2027-05-21', '2027-05-22', '2027-05-23'];
  const y = {
    title: (x.title || 'FACCON 2027').replace(/2026/g, '2027'),
    description: (x.description || 'Facial Aesthetics & Cosmetology Conference').replace(/2026/g, '2027'),
    location: (x.location || p.venue_display || 'Delhi, India').replace(/2026/g, '2027'),
    dates: v,
    ...x,
    dates: v,
  };
  if (y.title && y.title.includes('2026')) {
    y.title = y.title.replace(/2026/g, '2027');
  }
  const w = {
    headline: '',
    body: '',
    ...(d.social_proof && typeof d.social_proof == 'object' ? d.social_proof : {}),
  };
  const j = {
    headline: '',
    note: '',
    submit_label: '',
    ...(d.registration && typeof d.registration == 'object' ? d.registration : {}),
  };
  const C = d.og_image_path || d.og_image_url || d.og_image;
  const T = typeof C == 'string' && C.trim() ? C.trim() : FALLBACK_LOGO;
  const S = resolveFacconImage(p.hero_image || p.image || p.background_image || '') || null;
  const A =
    Array.isArray(d.speakers) && d.speakers.length > 0
      ? d.speakers
      : Array.isArray(d.conference?.speakers) && d.conference.speakers.length > 0
        ? d.conference.speakers
        : Array.isArray(d.faculty) && d.faculty.length > 0
          ? d.faculty
          : [];
  const E = (_ = '') => {
    const M = _.toLowerCase();
    return M.includes('mridu') ? 0 : M.includes('sumeet') ? 1 : 2;
  };
  const L = A.filter((item) => item && typeof item == 'object')
    .map((item) => ({
      ...item,
      name: item.name ?? item.full_name ?? item.title ?? '',
      image: resolveFacconImage(item.image || item.photo || item.avatar || ''),
    }))
    .sort((_, M) => E(_.name) - E(M.name));
  const I = (Array.isArray(d.clinical_workshop_speakers) ? d.clinical_workshop_speakers : [])
    .map((item) => (typeof item == 'string' ? item.trim() : item?.name))
    .filter(Boolean);
  const te = Array.isArray(d.offerings) ? d.offerings.filter((item) => item && (item.title || item.description)) : [];
  const G = (Array.isArray(d.workshops) ? d.workshops : []).map((item) => ({
    ...item,
    date: g(item.date) ? '' : item.date,
    sessions: Array.isArray(item.sessions) ? item.sessions : [],
  }));
  const D = (Array.isArray(d.schedule_days) ? d.schedule_days : []).map((item) => ({
    label: item.label ?? '',
    items: Array.isArray(item.items) ? item.items : [],
  }));
  const $ = (Array.isArray(d.faq) ? d.faq : [])
    .map((item) => ({
      q: item?.q ?? item?.question ?? '',
      a: item?.a ?? item?.answer ?? '',
    }))
    .filter((item) => item.q && item.a);
  return {
    conference: u,
    hero: p,
    stats: h,
    event_2026: y,
    event_2027: y,
    social_proof: w,
    registration: j,
    speakers: L,
    clinical_workshop_speakers: I,
    offerings: te,
    why_attend: Array.isArray(d.why_attend) ? d.why_attend.filter(Boolean) : [],
    reference_benefits: Array.isArray(d.reference_benefits) ? d.reference_benefits.filter(Boolean) : [],
    audience: Array.isArray(d.audience) ? d.audience.filter(Boolean) : [],
    workshops: G,
    schedule_days: D,
    faq: $,
    og_image_path: T,
    resolvedHeroImage: S,
  };
}
export async function fetchConference() {
  const e = `${API_URL}/conference-data`;
  const response = await fetch(e, {
    headers: {
      Accept: 'application/json',
    },
  });
  if (!response.ok) throw new Error(`Conference request failed (${response.status})`);
  const data = await response.json();
  const l = unwrapConference(data);
  if (!l) throw new Error('Invalid conference API response');
  return normalizeConference(l);
}
export async function submitFacconInquiry(e) {
  const r = `${API_URL}/faccon-inquiries`;
  const response = await fetch(r, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(e),
  });
  const l = response.headers.get('content-type');
  if (l && l.includes('application/json')) {
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || `Submission failed (${response.status})`);
    return data;
  } else
    throw response.ok
      ? new Error('Server returned a non-JSON success response.')
      : response.status === 404
        ? new Error('Endpoint not found (404). Please ensure the backend is deployed and the URL is correct.')
        : new Error(
            `Server returned an error (${response.status}). Expected JSON but received ${l || 'unknown content'}.`,
          );
}
export function initials(e) {
  const r = (e || '').trim();
  return r
    ? r
        .replace(/^Dr\.\s*/i, '')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((item) => item[0])
        .join('')
        .toUpperCase()
    : '?';
}
export function setMeta(e, r, i = false) {
  const l = i ? 'property' : 'name';
  let c = document.querySelector(`meta[${l}="${e}"]`);
  c || ((c = document.createElement('meta')), c.setAttribute(l, e), document.head.appendChild(c));
  c.setAttribute('content', r);
}
