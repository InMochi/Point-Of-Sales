import { useState, useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { findCustomer } from "../services/customerService";
import { findProduct } from "../services/productService";

export default function OrderModal({ open, onClose, onSave, defaultValues }) {
  const { register, handleSubmit, reset, setValue ,control } = useForm({
    defaultValues: {
      items: [{ productCode: "", quantityOrdered: 1, priceEach: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const handleProductChange = (e, index) => {
    const selectedProductCode = e.target.value;

    const productData = products.find(p => p.productCode === selectedProductCode);

    if (productData) {
      setValue(`items.${index}.priceEach`, productData.MSRP)
    }
  };

  const [customers, setCustomer] = useState([]);

  useEffect(() => {
    findCustomer().then((res) => {
      setCustomer(res.data.data || res.data);
    });
  }, []);

  const [products, setProduct] = useState([]);

  useEffect(() => {
    findProduct().then((res) => {
      setProduct(res.data.data || res.data);
    });
  }, []);

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({
        orderDate: "",
        requiredDate: "",
        shippedDate: "",
        status: "",
        comments: "",
        customerNumber: "",
      });
    }
  }, [defaultValues, reset]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white w-full max-w-4xl p-8 rounded-lg shadow-xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-xl font-bold mb-6 border-b pb-2">
          {defaultValues ? "Edit Order" : "Add Order"}
        </h2>

        <form
          onSubmit={handleSubmit((data) => {
            console.log("SUBMIT:", data);
            onSave(data);
          })}
          className="space-y-6"
        >
  
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Order Information</h3>
              <div>
                <label className="block text-sm font-medium mb-1">Order Date</label>
                <input {...register("orderDate")} type="date" className="border rounded p-2 w-full focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Required Date</label>
                <input {...register("requiredDate")} type="date" className="border rounded p-2 w-full focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Shipped Date</label>
                <input {...register("shippedDate")} type="date" className="border rounded p-2 w-full focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>

              <select {...register("status")} className="border rounded p-2 w-full bg-white">
                <option value="">-- Select Status --</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="RESIGNED">Resigned</option>
                <option value="PROBATION">Probation</option>
              </select>

              <textarea 
                {...register("comments")} 
                placeholder="Comments" 
                className="border rounded p-2 w-full h-20 outline-none"
              />

              <select {...register("customerNumber")} className="border rounded p-2 w-full bg-white">
                <option value="">-- Belongs To --</option>
                {customers.map((o) => (
                  <option key={o.customerNumber} value={o.customerNumber}>
                    {o.customerName} ({o.customerNumber})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Order Items</h3>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {fields.map((item, index) => (
                  <div key={item.id} className="p-4 border rounded-md bg-gray-50 relative group">
                    <div className="grid grid-cols-1 gap-2">
                        <select
                         {...register(`items.${index}.productCode`)}
                         onChange={(e) => {
                          register(`items.${index}.productCode`).onChange(e);
                          handleProductChange(e, index);
                         }}
                         className="border rounded p-2 w-full bg-white"
                         >
                          <option value="">--  Products  --</option>
                          {products.map((o) => (
                            <option key={o.productCode} value={o.productCode}>
                              {o.productName} ({o.productCode})
                          </option>
                          ))}
                        </select>
                      <div className="flex gap-2">
                        <input {...register(`items.${index}.quantityOrdered`)} type="number" placeholder="Quantity" className="border p-2 rounded w-1/2 bg-white" />
                        <input {...register(`items.${index}.priceEach`)} type="number" placeholder="Quantity" className="border p-2 rounded w-1/2 bg-white" />
                      </div>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => remove(index)}
                      className="mt-2 text-red-500 text-sm hover:underline"
                    >
                      Hapus Barang
                    </button>
                  </div>
                ))}
              </div>
              
              <button
                type="button"
                onClick={() => append({ productCode: "", quantityOrdered: 1, priceEach: 0 })}
                className="w-full py-2 border-2 border-dashed border-gray-300 rounded text-gray-500 hover:bg-gray-50 transition-colors"
              >
                + Tambah Barang
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t">
            <button 
              type="button" 
              onClick={onClose}
              className="px-6 py-2 border rounded text-gray-600 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-2 rounded font-semibold hover:bg-blue-700 transition-colors"
            >
              Save Order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
