import api from "./api";

export const getOrderDetail = (page = 1) => {
    return api.get(`/detail?page=${page}`);
}

export const storeOrderDetail = (data) => {
    return api.post("/detail", data);
}

export const updateOrderDetail = (id, data) => {
    return api.post(`/detail/${id}`, data)
}

export const deleteOrderDetail = (id) => {
    return api.delete(`/detail/${id}`)
}

// export const findOrderDetails = () => {
//     return api.get(`/OrderDetails/all`)
// }
