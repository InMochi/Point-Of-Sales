import api from "./api";


export const storeOffice = (data) => api.post("/office", data);

export const updateOffice = (id, data) => {
  return api.post(`/office/${id}`, data);
};

export const deleteOffice = (id) => api.delete(`/office/${id}`);

export const getOffices = (page = 1, search = "") => {
  return api.get(`/office`, {
    params: {
      page: page,
      search: search
    }
  });
};



export const findOffice = () => api.get("/office/all");