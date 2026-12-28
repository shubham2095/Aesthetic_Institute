const BASE_URL = '/api';
let onUnauthorized = () => {};
export const setUnauthorizedHandler = (handler) => {
  onUnauthorized = handler;
};
async function request(endpoint, options = {}) {
  const headers = { ...options.headers };
  if (!(options.body instanceof FormData) && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const response = await fetch(`${BASE_URL}${endpoint.startsWith('/auth/') ? '' : '/admin'}${endpoint}`, {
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
    logout: () => request('/auth/logout', { method: 'POST' }),
  },
  content: {
    list: () => request('/content'),
    update: (key, value) => request('/content', { method: 'PUT', body: JSON.stringify({ key, value }) }),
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
    stats: () => request("/stats"),
    registrations: () => request("/registrations"),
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
    list: () => request("/hero"),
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
    return sPath.startsWith("/") ? sPath : `/${sPath}`;
  },
};
