import api from "./axiosConfig";
export const getStates = () => api.get("/location/states").then(r => r.data);
export const getCities = (state) => api.get(`/location/cities/${encodeURIComponent(state)}`).then(r => r.data);
