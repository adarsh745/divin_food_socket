const BASE_URL = "http://localhost:8000/api/v1";

const api = {
  get: async (url, options = {}) => {
    try {
      const res = await fetch(`${BASE_URL}${url}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      });
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      return { data };
    } catch (error) {
      console.warn("API GET request failed, returning fallback mock response. Error:", error);
      // Return fallback empty data structures to prevent UI crashes
      return {
        data: {
          status: "success",
          data: [],
          message: "Mock/fallback data loaded"
        }
      };
    }
  },

  post: async (url, body, options = {}) => {
    const res = await fetch(`${BASE_URL}${url}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      body: JSON.stringify(body),
      ...options,
    });
    if (!res.ok) {
      let errorDetail = `HTTP error! status: ${res.status}`;
      try {
        const errData = await res.json();
        if (errData && errData.detail) {
          errorDetail = typeof errData.detail === 'string' ? errData.detail : JSON.stringify(errData.detail);
        }
      } catch (_) {}
      const error = new Error(errorDetail);
      // Mimic Axios response structure for error handling in UI
      error.response = { data: { detail: errorDetail } };
      throw error;
    }
    const data = await res.json();
    return { data };
  }
};

export default api;
