import api from "./axiosConfig";
export const getAllCourses = () => api.get("/courses").then(r => r.data);
export const getCourseById = (id) => api.get(`/courses/${id}`).then(r => r.data);
export const createCourse = (course) => api.post("/courses", course).then(r => r.data);
