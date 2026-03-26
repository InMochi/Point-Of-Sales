import api from "./api";


export const storeProduct = (data) => api.post("/product", data);

export const updateProduct = (id, data) => {
  return api.post(`/product/${id}`, data);
};

export const deleteProduct = (id) => api.delete(`/product/${id}`);

export const getProduct = (page = 1, search ="") => {
  return api.get(`/product`, {
    params: {
      page:page,
      search:search
    }
  });
};

export const findProduct = () => api.get("/product/all");