import api from "./axiosConfig";
export const signup = (user) => api.post("/auth/signup", user).then(r => r.data);
export const login = (creds) => api.post("/auth/login", creds).then(r => r.data);
export const contact = (contactUs) => api.post("/contact/save", contactUs).then(r => r.data);
