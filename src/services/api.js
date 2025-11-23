const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    const config = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      return data;
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  // GET request
  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;

    return this.request(url, { method: "GET" });
  }

  // POST request
  async post(endpoint, data) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // PUT request
  async put(endpoint, data) {
    return this.request(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, { method: "DELETE" });
  }

  // Universities API
  universities = {
    getAll: (params) => this.get("/universities", params),
    getById: (id) => this.get(`/universities/${id}`),
    getCategories: () => this.get("/universities/categories/list"),
    getCities: () => this.get("/universities/cities/list"),
    create: (data) => this.post("/universities", data),
    update: (id, data) => this.put(`/universities/${id}`, data),
    delete: (id) => this.delete(`/universities/${id}`),
  };

  // Applications API
  applications = {
    submit: (data) => this.post("/applications", data),
    getAll: (params) => this.get("/applications", params),
    getById: (id) => this.get(`/applications/${id}`),
    update: (id, data) => this.put(`/applications/${id}`, data),
    addNote: (id, message) =>
      this.post(`/applications/${id}/notes`, { message }),
    getStats: () => this.get("/applications/stats/summary"),
  };

  // Contacts API
  contacts = {
    submit: (data) => this.post("/contacts", data),
    getAll: (params) => this.get("/contacts", params),
    getById: (id) => this.get(`/contacts/${id}`),
    update: (id, data) => this.put(`/contacts/${id}`, data),
    respond: (id, message) => this.post(`/contacts/${id}/respond`, { message }),
    getStats: () => this.get("/contacts/stats/summary"),
  };

  // Admin API
  admin = {
    login: (credentials) => this.post("/admin/login", credentials),
    getDashboard: () => this.get("/admin/dashboard"),
    getUsers: () => this.get("/admin/users"),
    createUser: (data) => this.post("/admin/users", data),
    updateUser: (id, data) => this.put(`/admin/users/${id}`, data),
    deleteUser: (id) => this.delete(`/admin/users/${id}`),
    seedData: () => this.post("/admin/seed-data"),
  };

  // Auth helpers
  setAuthToken = (token) => {
    localStorage.setItem("authToken", token);
  };

  removeAuthToken = () => {
    localStorage.removeItem("authToken");
  };

  getAuthToken = () => {
    return localStorage.getItem("authToken");
  };

  isAuthenticated = () => {
    return !!this.getAuthToken();
  };
}

const api = new ApiService();

export default api;
