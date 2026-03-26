import { useState,useEffect } from "react";
import { useForm } from "react-hook-form";
import { findProduct } from "../services/productService";
import { findOrder } from "../services/orderService";


export default function OrderDetailModal({ open, onClose, onSave, defaultValues }) {
  const { register, handleSubmit, reset } = useForm();

  const [products, setProduct] = useState([]);

    useEffect(() => {
    findProduct().then(res => {
      setProduct(res.data.data || res.data);
    });
  }, []);

  const [orders, setOrder] = useState([]);

    useEffect(() => {
    findOrder().then(res => {
      setOrder(res.data.data || res.data);
    });
  }, []);

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({   orderNumber: "" , productCode: "", quantityOrdered: "", priceEach: "", orderLineNumber: ""});
    }
  }, [defaultValues, reset]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 w-full max-w-md rounded">
        <h2 className="font-bold mb-4">
          {defaultValues ? "Edit Order Detail" : "Add Order Detail"}
        </h2>

        <form
          onSubmit={handleSubmit((data) => {
            console.log("SUBMIT:", data.data);
            onSave(data);
          })}
          className="space-y-3"
        >

          
          <select {...register("orderNumber")} className="border p-2 w-full">
            <option value="">-- Recipe --</option>
            {orders.map(o => (
              <option key={o.orderNumber} value={o.orderNumber}>
                ({o.orderNumber})
              </option>
            ))}
          </select>
          <select {...register("productCode")} className="border p-2 w-full">
            <option value="">-- Products --</option>
            {products.map(o => (
              <option key={o.productCode} value={o.productCode}>
                {o.productName} ({o.productCode})
              </option>
            ))}
          </select>
          <input {...register("quantityOrdered")}  placeholder="quantityOrdered" className="border p-2 w-full" />
          <input {...register("priceEach")}  placeholder="priceEach" className="border p-2 w-full" />
          <input {...register("orderLineNumber")}  placeholder="orderLineNumber" className="border p-2 w-full" />
          
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose}>Cancel</button>

            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}