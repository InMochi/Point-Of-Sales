import DataTable from "react-data-table-component";

export default function OrderTable({ data, onEdit, onDelete , onSearch}) {
  console.log("TABLE DATA:", data);


  

  const columns = [
    { name: "RecipeNumber", selector: r => r.orderNumber, sortable: true },
    { name: "orderDate", selector: r => r.orderDate, sortable: true },
    { name: "status", selector: r => r.status},
    { name: "belongsTo", selector: r => r.customerNumber ?? "N/A"},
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
