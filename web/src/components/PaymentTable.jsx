import DataTable from "react-data-table-component";
import { useState } from "react";

export default function PaymentTable({ data, onEdit, onDelete }) {
  console.log("TABLE DATA:", data);

  const [filter, setFilter] = useState("");

  const filtered = (data || []).filter(o =>
  (o.customerNumber || o.checkNumber || "")
    .toLowerCase()
    .includes(filter.toLowerCase())
  );

  

  const columns = [
    { name: "Customer", selector: r => r.customerNumber, sortable: true },
    { name: "Check", selector: r => r.checkNumber, sortable: true },
    { name: "PaymentDATE", selector: r => r.paymentDate},
    { name: "Amount", selector: r => r.amount},
    {
      name: "Action",
      cell: row => (
        <div className="space-x-2">
          <button onClick={() => onEdit(row)} className="text-blue-600">Edit</button>
          <button onClick={() => onDelete(row.checkNumber)} className="text-red-600">Delete</button>
        </div>
      )
    }
  ];

  return (
    <>
    
      <input
        placeholder="Find Transaction..."
        className="border p-2 mb-2 rounded w-full md:w-1/3"
        onChange={e => setFilter(e.target.value)}
        
      />

      <DataTable
        columns={columns}
        data={filtered}
        responsive
        highlightOnHover
      />
    </>
  );
}
