import api from "./api";

export const getOrder = (page = 1, search = "") => {
    return api.get(`/order`, {
        params: {
            page: page,
            search: search
        }
    });
}

export const storeOrder = (data) => {
    return api.post("/order", data);
}

export const updateOrder = (id, data) => {
    return api.post(`/order/${id}`, data)
}

export const deleteOrder = (id) => {
    return api.delete(`/order/${id}`)
}

export const findOrder = () => {
    return api.get(`/order/all`)
}
