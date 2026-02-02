import http from "./apiService";

export const analyticsService = {
  getSummary() {
    return http.get("/analytics/summary");
  },

  getTimeline(range) {
    return http.get("/analytics/timeline", {
      params: { range }
    });
  },

  getDonors() {
    return http.get("/analytics/donors");
  },

  getDonorList(page, size, from, to, groupBy, search, sort) {
    return http.get("/analytics/donors-list", {
      params: { page, size, from, to, groupBy, search, sort }
    });
  }
};
