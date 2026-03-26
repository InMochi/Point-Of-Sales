import { useEffect, useState, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import OrderTable from "../components/OrderTable";
import OrderModal from "../components/OrderModal";
import ImportExcel from "../components/ImportExcel";
import { exportOrder, exportPDF } from "../utils/exportOrder";
import {
  getOrder,
  storeOrder,
  updateOrder,
  deleteOrder,
} from "../services/orderService";

export default function Order() {
  const [data, setData] = useState([]);
  const [meta, setMeta] = useState({});
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);


  const load = useCallback(async () => {
    try {
      const res = await getOrder(page);

      setData(res.data.data || []);
      setMeta(res.data || {});
      
    } catch (err) {
      console.error("API ERROR:", err);
      setData([]);
    }
  }, [page]);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getOrder(page, search);

        setData(res.data.data || []);
        setMeta(res.data || {});
        
      } catch (err) {
        console.error(err);
        setData([]);
      }
    };

    fetchData();
  }, [page, search]);

  const save = async (form) => {
    try {
      if (edit) {
        await updateOrder(edit.orderNumber, form);
      } else {
        await storeOrder(form);
      }

      setOpen(false);
      setEdit(null);
      load(); 
    } catch (err) {
      console.error("SAVE ERROR:", err);
        const errors = err.response?.data?.errors;
        const msg = errors 
          ? Object.values(errors).flat().join(', ') 
          : (err.response?.data?.message || err.message || 'Unknown Error');
        alert(`Error: ${msg}`);
    }
  };

  const remove = async (id) => {
    if (confirm("Delete this data?")) {
      try {
        await deleteOrder(id);
        load();
      } catch (err) {
        console.error(err);
        const errors = err.response?.data?.errors;
        const msg = errors 
          ? Object.values(errors).flat().join(', ') 
          : (err.response?.data?.message || err.message || 'Unknown Error');
        alert(`Error: ${msg}`);
      }
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <main className="p-6 w-full space-y-4">
        <h1 className="text-2xl font-bold">Order Management</h1>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Add
          </button>

          <button onClick={() => exportOrder(data)}>
            Export Excel
          </button>

          <button onClick={() => exportPDF(data)}>
            Export PDF
          </button>

          <ImportExcel onImport={(d) => console.log(d)} />
        </div>

        <OrderTable
          data={data}
          onEdit={(row) => {
            setEdit(row);
            setOpen(true);
          }}
          onDelete={remove}
          onSearch={setSearch}
        />

        <OrderModal
          open={open}
          onClose={() => setOpen(false)}
          onSave={save}
          defaultValues={edit}
        />

        <div className="flex gap-2 mt-4 items-center">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Prev
          </button>

          <span>
            Page {meta.current_page || 1} of {meta.last_page || 1}
          </span>

          <button
            disabled={page === meta.last_page}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}