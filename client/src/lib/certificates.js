import { API_URL } from '@/config';
export const NOT_FOUND_MESSAGE =
  "We couldn't find a certificate matching these details. Please double-check the certificate number and name, then try again.";
export const certificateError = async (e) => {
  const r = e.headers.get('content-type');
  if (r && r.includes('application/json')) {
    const data = await e.json();
    if (!e.ok || data.success === false || data.verified === false)
      throw e.status === 404 || e.status === 400
        ? new Error(NOT_FOUND_MESSAGE)
        : e.status === 429
          ? new Error('Too many verification attempts. Please wait a minute before trying again.')
          : new Error(data.message || NOT_FOUND_MESSAGE);
    return data;
  }
  throw e.status === 404
    ? new Error(NOT_FOUND_MESSAGE)
    : e.status === 429
      ? new Error('Too many verification attempts. Please wait a minute before trying again.')
      : e.ok
        ? new Error('Received an unexpected response from the server.')
        : new Error(`Server error (${e.status}). Please try again later.`);
};
export const verifyCertificate = async ({ name, certificateNumber }) => {
  const i = new URLSearchParams({
    name: name.trim(),
    certificateNumber: certificateNumber.trim(),
  });
  const response = await fetch(`${API_URL}/certificates/verify?${i.toString()}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });
  return certificateError(response);
};
export const CERTIFICATE_URL_KEYS = ['image', 'certificateUrl', 'fileUrl', 'imageUrl', 'downloadUrl', 'pdfUrl', 'url'];
export const findCertificateUrl = (e) => {
  if (!e || typeof e != 'object') return null;
  for (const r of CERTIFICATE_URL_KEYS) if (typeof e[r] == 'string' && e[r]) return e[r];
  if (e.certificate) {
    const r = findCertificateUrl(e.certificate);
    if (r) return r;
  }
  if (e.data) {
    const r = findCertificateUrl(e.data);
    if (r) return r;
  }
  return null;
};
export const downloadCertificate = async (e, r = 'certificate') => {
  let i;
  try {
    const response = await fetch(e, {
      method: 'GET',
    });
    if (!response.ok) throw new Error('bad-response');
    i = await response.blob();
  } catch {
    window.open(e, '_blank', 'noopener,noreferrer');
    return;
  }
  const l = (i.type && i.type.split('/')[1]) || 'pdf';
  const c = URL.createObjectURL(i);
  const d = document.createElement('a');
  d.href = c;
  d.download = `${r}.${l}`;
  document.body.appendChild(d);
  d.click();
  document.body.removeChild(d);
  setTimeout(() => URL.revokeObjectURL(c), 2e3);
};
export const MAX_ATTEMPTS = 5;
export const LOCK_MS = 60 * 1e3;
export const ATTEMPTS_KEY = 'aii_cert_verify_attempts';
export const readAttempts = () => {
  try {
    const e = sessionStorage.getItem(ATTEMPTS_KEY);
    return e
      ? JSON.parse(e)
      : {
          count: 0,
          lockUntil: 0,
        };
  } catch {
    return {
      count: 0,
      lockUntil: 0,
    };
  }
};
export const writeAttempts = (e) => {
  try {
    sessionStorage.setItem(ATTEMPTS_KEY, JSON.stringify(e));
  } catch {}
};
export const EMPTY_CERTIFICATE_FORM = {
  certificateNumber: '',
  name: '',
  website: '',
};
