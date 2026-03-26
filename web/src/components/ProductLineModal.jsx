import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function EmployeeModal({ open, onClose, onSave, defaultValues }) {
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (defaultValues) {
      reset(defaultValues);
    } else {
      reset({   textDescription: "" , htmlDescription: "", image: ""});
    }
  }, [defaultValues, reset]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 w-full max-w-md rounded">
        <h2 className="font-bold mb-4">
          {defaultValues ? "Edit productLine" : "Add productLine"}
        </h2>

        <form
          onSubmit={handleSubmit((data) => {
            console.log("SUBMIT:", data.data);
            onSave(data);
          })}
          className="space-y-3"
        >

          <input {...register("textDescription")} placeholder="textDescription" className="border p-2 w-full" />
          <input {...register("htmlDescription")} placeholder="htmlDescription" className="border p-2 w-full" />
          <input {...register("image")} placeholder="image" className="border p-2 w-full" />

          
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