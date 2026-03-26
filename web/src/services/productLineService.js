import api from "./api";

export const getProductLine = (page = 1, search = "") => {
    return api.get(`/productl`,{
        params: {
            page: page,
            search: search
        }
    });
}

export const storeProductLine = (data) => {
    return api.post("/productl", data);
}

export const updateProductLine = (id, data) => {
    return api.post(`/productl/${id}`, data)
}

export const deleteProductLine = (id) => {
    return api.delete(`/productl/${id}`)
}

export const findProductLine = () => api.get("/productl/all");