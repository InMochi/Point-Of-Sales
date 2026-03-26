import { useState,useEffect } from "react";
import { useForm } from "react-hook-form";
import { findCustomer } from "../services/customerService";


export default function PaymentModal({ open, onClose, onSave, defaultValues }) {
  const { register, handleSubmit, reset } = useForm();

  const [customers, setCustomer] = useState([]);

    useEffect(() => {
    findCustomer().then(res => {
      setCustomer(res.data.data || res.data);
    });
  }, []);

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({   cutomerNumber: "" , checkNumber: "", paymentDate: "", amount: ""});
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

          
          <select {...register("customerNumber")} className="border p-2 w-full">
            <option value="">-- Customer --</option>
            {customers.map(o => (
              <option key={o.cutomerNumber} value={o.customerNumber}>
                {o.customerName}({o.customerNumber})
              </option>
            ))}
          </select>
          <div className="mt-2"><label className="font-bold mt-10">PaymentDate</label></div>
          <input {...register("paymentDate")} type="date"  placeholder="PaymentDate" className="border p-2 w-full" />
          <input {...register("amount")}  placeholder="Amount" className="border p-2 w-full" />
          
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