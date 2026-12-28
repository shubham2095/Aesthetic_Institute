const BASE_URL = import.meta.env.VITE_API_URL || '/api';
const TOKEN_KEY = 'admin_token';
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const saveToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);
let onUnauthorized = () => {};
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};
async function request(endpoint, options = {}) {
  const token = getToken();

  // Create headers object
  const headers = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  // Only add Content-Type: application/json if body is not FormData
  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401 && !endpoint.startsWith('/auth/')) onUnauthorized();

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Something went wrong");
  }

  return response.json();
}

export const api = {
  auth: {
    login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    me: () => request('/auth/me'),
  },
  courses: {
    list: () => request("/courses"),
    get: (id) => request(`/courses/${id}`),
    create: (data) =>
      request("/courses", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      request(`/courses/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      request(`/courses/${id}`, {
        method: "DELETE",
      }),
  },
  admin: {
    stats: () => request("/admin/stats"),
    registrations: () => request("/admin/registrations"),
  },
  conference: {
    get: () => request("/conference-data"),
    update: (data) =>
      request("/conference-data", {
        method: "PUT",
        body: JSON.stringify(data),
      }),
  },
  testimonials: {
    list: () => request("/testimonials"),
    get: (id) => request(`/testimonials/${id}`),
    create: (data) =>
      request("/testimonials", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      request(`/testimonials/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      request(`/testimonials/${id}`, {
        method: "DELETE",
      }),
  },
  alumni: {
    list: () => request("/alumni"),
    get: (id) => request(`/alumni/${id}`),
    create: (data) =>
      request("/alumni", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      request(`/alumni/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      request(`/alumni/${id}`, {
        method: "DELETE",
      }),
  },
  blogs: {
    list: (category) =>
      request("/blogs" + (category ? `?category=${category}` : "")),
    get: (slug) => request(`/blogs/${slug}`),
    create: (data) =>
      request("/blogs", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      request(`/blogs/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      request(`/blogs/${id}`, {
        method: "DELETE",
      }),
  },
  hero: {
    list: () => request("/hero/admin"),
    publicList: () => request("/hero"),
    get: (id) => request(`/hero/${id}`),
    create: (data) =>
      request("/hero", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      request(`/hero/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      request(`/hero/${id}`, {
        method: "DELETE",
      }),
  },
  inquiries: {
    list: () => request("/inquiries"),
    submit: (data) =>
      request("/inquiries", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      request(`/inquiries/${id}`, {
        method: "DELETE",
      }),
  },
  facconInquiries: {
    list: () => request("/faccon-inquiries"),
    get: (id) => request(`/faccon-inquiries/${id}`),
    updateStatus: (id, status) =>
      request(`/faccon-inquiries/${id}`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
    delete: (id) =>
      request(`/faccon-inquiries/${id}`, {
        method: "DELETE",
      }),
  },
  enrollments: {
    list: () => request("/enrollments"),
    get: (id) => request(`/enrollments/${id}`),
    delete: (id) =>
      request(`/enrollments/${id}`, {
        method: "DELETE",
      }),
  },
  payments: {
    list: (params = {}) => {
      const query = new URLSearchParams();
      if (params.status) query.append("status", params.status);
      if (params.page) query.append("page", params.page.toString());
      if (params.limit) query.append("limit", params.limit.toString());
      if (params.search) query.append("search", params.search);
      return request(`/payment?${query.toString()}`);
    },
    get: (txnNo) => request(`/payment/${txnNo}`),
    updateStatus: (id, status, note) =>
      request(`/payment/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, verificationNote: note }),
      }),
    delete: (id) =>
      request(`/payment/${id}`, {
        method: "DELETE",
      }),
  },
  certificates: {
    list: (search) =>
      request(
        "/certificates" +
          (search ? `?search=${encodeURIComponent(search)}` : ""),
      ),
    get: (id) => request(`/certificates/${id}`),
    create: (data) =>
      request("/certificates", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      request(`/certificates/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      request(`/certificates/${id}`, {
        method: "DELETE",
      }),
    verify: (data) =>
      request("/certificates/verify", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },
  upload: (formData) =>
    request("/upload", {
      method: "POST",
      body: formData,
    }),
  getImageUrl: (path) => {
    if (!path) return "";
    const sPath = String(path);
    if (sPath.startsWith("http") || sPath.startsWith("data:")) return sPath;
    const baseUrl =
      import.meta.env.VITE_ASSET_URL || "";
    // Ensure properly formatted URL with single slash
    const normalizedBase = baseUrl.replace(/\/$/, "");
    const normalizedPath = sPath.startsWith("/") ? sPath : `/${sPath}`;
    return `${normalizedBase}${normalizedPath}`;
  },
};
