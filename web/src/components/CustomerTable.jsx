import DataTable from "react-data-table-component";

export default function CustomerTable({ data, onEdit, onDelete, onSearch }) {
  console.log("TABLE DATA:", data);

  const columns = [
    { name: "Code", selector: r => r.customerNumber, sortable: true },
    { name: "Name", selector: r => r.customerName, sortable: true },
    { name: "City", selector: r => r.city},
    { name: "RepEmployee", selector: r => r.salesRepEmployeeNumber ?? "Nothing To Report"},
    {
      name: "Action",
      cell: row => (
        <div className="space-x-2">
          <button onClick={() => onEdit(row)} className="text-blue-600">Edit</button>
          <button onClick={() => onDelete(row.customerNumber)} className="text-red-600">Delete</button>
        </div>
      )
    }
  ];

  return (
    <>
    
      <input
        placeholder="Search Customer Name or Number..."
        className="border p-2 mb-2 rounded w-full md:w-1/3"
        onChange={e => onSearch(e.target.value)}
        
      />

      <DataTable
        columns={columns}
        data={data}
        responsive
        highlightOnHover
      />
    </>
  );
}
