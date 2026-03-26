import { useState,useEffect } from "react";
import { useForm } from "react-hook-form";
import { findEmployee } from "../services/employeeService";

export default function CustomerModal({ open, onClose, onSave, defaultValues }) {
  const { register, handleSubmit, reset } = useForm();

  const [employees, setEmployee] = useState([]);

  useEffect(() => {
    findEmployee().then(res => {
      setEmployee(res.data.data || res.data);
    });
  }, []);

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({  customerName: "", contactLastName: "" , contactFirstName: "", phone: "", addressLine1: "", addressLine2: "", city: "", state: "", postalCode: "",country: "",salesRepEmployeeNumber: "", creditLimit: ""});
    }
  }, [defaultValues, reset]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 w-full max-w-4xl rounded max-h-[90vh] overflow-y-auto">
        <h2 className="font-bold mb-4">
          {defaultValues ? "Edit Customer" : "Add Customer"}
        </h2>

        <form
          onSubmit={handleSubmit((data) => {
            console.log("SUBMIT:", data);
            onSave(data);
          })}
          className="grid grid-cols-2 gap-3"
        >
          <input {...register("customerName")} placeholder="Customer Name *" className="border p-2 col-span-2" />
          
          <input {...register("contactLastName")} placeholder="Contact Last Name" className="border p-2" />
          <input {...register("contactFirstName")} placeholder="Contact First Name" className="border p-2" />
          
          <input {...register("phone")} placeholder="Phone" className="border p-2" />
          <input {...register("creditLimit")} type="number" placeholder="Credit Limit" className="border p-2" />
          
          <input {...register("addressLine1")} placeholder="Address Line 1" className="border p-2" />
          <input {...register("addressLine2")} placeholder="Address Line 2" className="border p-2" />
          
          <input {...register("city")} placeholder="City" className="border p-2" />
          <input {...register("state")} placeholder="State" className="border p-2" />
          
          <input {...register("postalCode")} placeholder="Postal Code" className="border p-2" />
          <input {...register("country")} placeholder="Country" className="border p-2" />

          <div className="col-span-2 space-y-2">
            <label className="block text-sm font-medium">Sales Rep Employee</label>
            <select {...register("salesRepEmployeeNumber")} className="border p-2 w-full">
              <option value="">-- Select Employee --</option>
              {employees.map(o => (
                <option key={o.employeeNumber} value={o.employeeNumber}>
                  {o.lastName}, {o.firstName} ({o.employeeNumber})
                </option>
              ))}
            </select>
          </div>

          <div className="col-span-2 flex justify-end gap-2 pt-4">
            <button type="button" onClick={onClose} className="px-6 py-2 border rounded hover:bg-gray-100">
              Cancel
            </button>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
