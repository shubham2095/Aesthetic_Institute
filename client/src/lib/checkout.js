import { API_URL } from '@/config';
export const authHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
  Accept: 'application/json',
});
export const readJson = async (e) => {
  const r = e.headers.get('content-type');
  if (r && r.includes('application/json')) {
    const data = await e.json();
    if (!e.ok) throw new Error(data.message || `Request failed (${e.status})`);
    return data;
  } else
    throw (
      await e.text(),
      e.ok
        ? new Error('Received non-JSON response from server.')
        : e.status === 404
          ? new Error('Endpoint not found (404). Please check the API URL.')
          : new Error(`Server error (${e.status}). Please try again later.`)
    );
};
export const saveProfile = async (e) => {
  const response = await fetch(`${API_URL}/user/profile`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(e),
  });
  return readJson(response);
};
export const initiatePayment = async (e, r, i, l, c) => {
  const response = await fetch(`${API_URL}/payment/initiate`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({
      amount: e,
      courseId: r,
      customerName: i,
      customerEmail: l,
      customerMobile: c,
    }),
  });
  return readJson(response);
};
export const getPaymentStatus = async (e) => {
  const response = await fetch(`${API_URL}/payment/${e}`, {
    headers: authHeaders(),
  });
  return readJson(response);
};
