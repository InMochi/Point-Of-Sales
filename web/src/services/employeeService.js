import api from "./api";

export const storeEmployee = (data) => api.post("/employee", data);

export const updateEmployee = (id, data) => {
  return api.post(`/employee/${id}`, data);
};

export const deleteEmployee = (id) => api.delete(`/employee/${id}`);

export const getEmployee = (page = 1, search = "") => {
  return api.get(`/employee`, {
    params:{
      page: page,
      search: search
    }
  });
};

export const findEmployee = () => api.get("/employee/all");
