import { API_URL } from '@/config';
import { friendlyError } from '@/utils/errors.js';
export async function submitInquiry({ fullName, email, phone, courseInterest = '', message = '' }) {
  const response = await fetch(`${API_URL}/inquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      fullName,
      email,
      phone,
      courseInterest,
      message,
    }),
  });
  let u = null;
  try {
    u = await response.json();
  } catch {
    u = null;
  }
  if (!response.ok || !u?.success)
    throw new Error(friendlyError(u?.message, `Submission failed (${response.status}). Please try again.`));
  return u;
}
