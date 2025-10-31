import api from "./axiosConfig";
export const createOrder = (amount, receipt) =>
  api.post(`/enrollments/create-order?amount=${amount}&receipt=${receipt}`).then(r => {
    // backend returns JSON string in earlier example; check type
    try { return JSON.parse(r.data); } catch(e) { return r.data; }
  });
export const verifyPayment = (payload) => api.post("/enrollments/verify", payload).then(r => r.data);
