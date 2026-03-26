import DataTable from "react-data-table-component";
import { useState } from "react";

export default function OrderDetailTable({ data, onEdit, onDelete }) {
  console.log("TABLE DATA:", data);

  const [filter, setFilter] = useState("");

  const filtered = (data || []).filter(o =>
  (o.orderNumber || o.productCode || "")
    .toLowerCase()
    .includes(filter.toLowerCase())
  );

  

  const columns = [
    { name: "orderNumber", selector: r => r.orderNumber, sortable: true },
    { name: "productCode", selector: r => r.productCode, sortable: true },
    { name: "quantity", selector: r => r.quantityOrdered},
    { name: "orderLineNumber", selector: r => r.orderLineNumber},
    {
      name: "Action",
      cell: row => (
        <div className="space-x-2">
          <button onClick={() => onEdit(row)} className="text-blue-600">Edit</button>
          <button onClick={() => onDelete(row.orderNumber)} className="text-red-600">Delete</button>
        </div>
      )
    }
  ];

  return (
    <>
    
      <input
        placeholder="Search OrderNumber..."
        className="border p-2 mb-2 rounded w-full md:w-1/3"
        onChange={e => setFilter(e.target.value)}
        
      />

      <DataTable
        columns={columns}
        data={filtered}
        pagination
        responsive
        highlightOnHover
      />
    </>
  );
}
