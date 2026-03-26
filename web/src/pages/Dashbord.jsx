//import { useEffect, useState } from "react";
import { useEffect, useState, useCallback } from "react";
import Sidebar from "../components/Sidebar";
import OfficeTable from "../components/OfficeTable";
import OfficeModal from "../components/OfficeModal";
import ImportExcel from "../components/ImportExcel";
import { exportExcel, exportPDF } from "../utils/export";
import {
  getOffices,
  storeOffice,
  updateOffice,
  deleteOffice,
} from "../services/officeService";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({});

  const load = useCallback(async () => {
    try {
      const res = await getOffices();
      setData(res.data?.data || res.data || []);
    } catch (err) {
      console.error("API error:", err);
      setData([]);
    }
  }, []);


  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await getOffices(page, search);
        setData(res.data.data);
        setMeta(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    loadData();
  }, [page, search]);

  const save = async (form) => {
    console.log("SAVE FORM:", form);
    console.log("EDIT DATA:", edit);

    try {
      if (edit) {
        console.log("UPDATE ID:", edit.officeCode);
        await updateOffice(edit.officeCode, form);
      } else {
        await storeOffice(form);
      }

      setOpen(false);
      setEdit(null);
      load();
    } catch (err) {
      console.error("SAVE ERROR:", err);
      const errors = err.response?.data?.errors;
      const msg = errors
        ? Object.values(errors).flat().join(", ")
        : err.response?.data?.message || err.message || "Unknown Error";
      alert(`Error: ${msg}`);
    }
  };

  const remove = async (id) => {
    if (confirm("Delete this data?")) {
      await deleteOffice(id);
      load();
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <main className="p-6 w-full space-y-4">
        <h1 className="text-2xl font-bold">Office Management</h1>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setOpen(true)}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Add
          </button>
          <button onClick={() => exportExcel(data)}>Export Excel</button>
          <button onClick={() => exportPDF(data)}>Export PDF</button>
          <ImportExcel onImport={(d) => console.log(d)} />
        </div>

        <OfficeTable
          data={data}
          onEdit={(row) => {
            setEdit(row);
            setOpen(true);
          }}
          onDelete={remove}
          onSearch={(value) => {
          setSearch(value);
          setPage(1); 
          }}
        />

        <OfficeModal
          open={open}
          onClose={() => setOpen(false)}
          onSave={save}
          defaultValues={edit}
        />

        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Prev
          </button>

          <span>
            Page {meta.current_page} of {meta.last_page}
          </span>

          <button
            disabled={page === meta.last_page}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
