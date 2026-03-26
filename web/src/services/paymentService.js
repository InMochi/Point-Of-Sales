import api from "./api";

export const getPayment = (page = 1) => {
    return api.get(`/payment?page=${page}`);
}

export const storePayment = (data) => {
    return api.post("/payment", data);
}

export const updatePayment = (id, data) => {
    return api.post(`/payment/${id}`, data)
}

export const deletePayment = (id) => {
    return api.delete(`/payment/${id}`)
}

// export const findPayments = () => {
//     return api.get(`/payment/all`)
// }
