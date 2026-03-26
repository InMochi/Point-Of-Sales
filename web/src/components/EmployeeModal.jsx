import { useState,useEffect } from "react";
import { useForm } from "react-hook-form";
import { findOffice } from "../services/officeService";
import { findEmployee } from "../services/employeeService";

export default function EmployeeModal({ open, onClose, onSave, defaultValues }) {
  const { register, handleSubmit, reset } = useForm();

  const [offices, setOffices] = useState([]);

  useEffect(() => {
    findOffice().then(res => {
      setOffices(res.data.data || res.data);
    });
  }, []);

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
      reset({  lastName: "", firstName: "" , extension: "", email: "", officeCode: "", reportsTo: "", jobTitle: ""});
    }
  }, [defaultValues, reset]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 w-full max-w-md rounded">
        <h2 className="font-bold mb-4">
          {defaultValues ? "Edit Employee" : "Add Employee"}
        </h2>

        <form
          onSubmit={handleSubmit((data) => {
            console.log("SUBMIT:", data.data);
            onSave(data);
          })}
          className="space-y-3"
        >

          
          <input {...register("lastName")} placeholder="LastName" className="border p-2 w-full" />
          <input {...register("firstName")} placeholder="FirstName" className="border p-2 w-full" />
          <input {...register("extension")} placeholder="Extension" className="border p-2 w-full" />
          <input {...register("email")} placeholder="Email" className="border p-2 w-full" />
          <select {...register("officeCode")} className="border p-2 w-full">
            <option value="">-- Select Office --</option>
            {offices.map(o => (
              <option key={o.officeCode} value={o.officeCode}>
                {o.city} ({o.officeCode})
              </option>
            ))}
          </select>

          <select {...register("reportsTo")} className="border p-2 w-full">
            <option value="">-- Select Manager (Optional) --</option>

            {employees.map(emp => (
              <option key={emp.employeeNumber} value={emp.employeeNumber}>
                {emp.firstName} ({emp.employeeNumber})
              </option>
            ))}
          </select>

          <input {...register("jobTitle")} placeholder="JobTitle" className="border p-2 w-full" />
          
          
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