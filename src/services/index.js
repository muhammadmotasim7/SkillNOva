import api from "./api";
import { mockCourses, mockUser, mockCommunityPosts } from "../data/mockData";

// Course endpoints
export const courseService = {
  getAllCourses: async () => {
    // In production, this would be: return api.get("/courses");
    return new Promise((resolve) =>
      setTimeout(() => resolve({ data: mockCourses }), 500)
    );
  },

  getCourseById: async (id) => {
    const course = mockCourses.find((c) => c.id === parseInt(id));
    return new Promise((resolve) =>
      setTimeout(() => resolve({ data: course }), 300)
    );
  },

  enrollCourse: async (courseId) => {
    // In production: return api.post(`/courses/${courseId}/enroll`);
    return new Promise((resolve) =>
      setTimeout(
        () =>
          resolve({
            data: { success: true, message: "Enrolled successfully" },
          }),
        800
      )
    );
  },
};

// Auth endpoints
export const authService = {
  login: async (email, password) => {
    // In production: return api.post("/auth/login", { email, password });
    return new Promise((resolve) =>
      setTimeout(() => {
        localStorage.setItem(
          "token",
          "mock-jwt-token-" + Date.now()
        );
        localStorage.setItem("user", JSON.stringify(mockUser));
        resolve({
          data: { token: "mock-jwt-token", user: mockUser },
        });
      }, 1000)
    );
  },

  signup: async (name, email, password) => {
    // In production: return api.post("/auth/signup", { name, email, password });
    return new Promise((resolve) =>
      setTimeout(() => {
        localStorage.setItem(
          "token",
          "mock-jwt-token-" + Date.now()
        );
        localStorage.setItem(
          "user",
          JSON.stringify({ ...mockUser, name, email })
        );
        resolve({
          data: {
            token: "mock-jwt-token",
            user: { ...mockUser, name, email },
          },
        });
      }, 1000)
    );
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },
};

// User endpoints
export const userService = {
  getProfile: async () => {
    // In production: return api.get("/user/profile");
    return new Promise((resolve) =>
      setTimeout(() => resolve({ data: mockUser }), 300)
    );
  },

  updateProfile: async (userData) => {
    // In production: return api.put("/user/profile", userData);
    const updated = { ...mockUser, ...userData };
    localStorage.setItem("user", JSON.stringify(updated));
    return new Promise((resolve) =>
      setTimeout(() => resolve({ data: updated }), 800)
    );
  },

  getDashboard: async () => {
    // In production: return api.get("/user/dashboard");
    return new Promise((resolve) =>
      setTimeout(
        () =>
          resolve({
            data: {
              user: mockUser,
              enrolledCourses: mockCourses.slice(0, 3),
              stats: {
                totalCourses: 5,
                completedCourses: 2,
                learningStreak: 12,
                totalHours: 124,
              },
            },
          }),
        500
      )
    );
  },
};

// Community endpoints
export const communityService = {
  getPosts: async () => {
    // In production: return api.get("/community/posts");
    return new Promise((resolve) =>
      setTimeout(() => resolve({ data: mockCommunityPosts }), 400)
    );
  },

  createPost: async (postData) => {
    // In production: return api.post("/community/posts", postData);
    const newPost = {
      id: mockCommunityPosts.length + 1,
      ...postData,
      avatar: mockUser.avatar,
      author: mockUser.name,
      timestamp: "just now",
      likes: 0,
      comments: 0,
    };
    return new Promise((resolve) =>
      setTimeout(() => resolve({ data: newPost }), 600)
    );
  },

  likePost: async (postId) => {
    // In production: return api.post(`/community/posts/${postId}/like`);
    return new Promise((resolve) =>
      setTimeout(() => resolve({ data: { success: true } }), 300)
    );
  },
};
