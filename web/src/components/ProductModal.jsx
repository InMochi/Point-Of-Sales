import { useState,useEffect } from "react";
import { useForm } from "react-hook-form";
import { findProductLine } from "../services/productLineService";


export default function ProductModal({ open, onClose, onSave, defaultValues }) {
  const { register, handleSubmit, reset } = useForm();

  const [productLine, setProductLine] = useState([]);

  useEffect(() => {
    findProductLine().then(res => {
      setProductLine(res.data.data || res.data);
    });
  }, []);


  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({  productName: "", productLine: "" , productScale: "", productDescription: "", quantityInStock: "", buyPrice: "", MSRP: ""});
    }
  }, [defaultValues, reset]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 w-full max-w-md rounded">
        <h2 className="font-bold mb-4">
          {defaultValues ? "Edit Product" : "Add Product"}
        </h2>

        <form
          onSubmit={handleSubmit((data) => {
            console.log("SUBMIT:", data.data);
            onSave(data);
          })}
          className="space-y-3"
        >

          
          <input {...register("productName")} placeholder="ProductName" className="border p-2 w-full" />
          <select {...register("productLine")} className="border p-2 w-full">
            <option value="">-- Select ProductLine --</option>
            {productLine.map(prd => (
              <option key={prd.productLine} value={prd.productLine}>
                {prd.textDescription} ({prd.productLine})
              </option>
            ))}
          </select>
          <input {...register("productScale")} placeholder="productScale" className="border p-2 w-full" />
          <input {...register("productDescription")} placeholder="productDescription" className="border p-2 w-full" />
          <input {...register("quantityInStock")} placeholder="quantityInStock" className="border p-2 w-full" />
          <input {...register("buyPrice")} placeholder="buyPrice" className="border p-2 w-full" />
          <input {...register("MSRP")} placeholder="MSRP" className="border p-2 w-full" />
          
          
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