import api from "./api";

export const getCustomer = (page = 1, search = "") => {
    return api.get(`/customer`, {
        params: {
            page: page,
            search: search
        }
    });
}

export const storeCustomer = (data) => {
    return api.post("/customer", data);
}

export const updateCustomer = (id, data) => {
    return api.post(`/customer/${id}`, data)
}

export const deleteCustomer = (id) => {
    return api.delete(`/customer/${id}`)
}

export const findCustomer = () => {
    return api.get(`/customer/all`)
}
