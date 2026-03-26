import DataTable from "react-data-table-component";

export default function ProductLineTable({ data, onEdit, onDelete, onSearch }) {
  console.log("TABLE DATA:", data);

  const columns = [
    { name: "ProductLine", selector: r => r.productLine, sortable: true , width: "150px"},
    { name: "textDescription", selector: r => r.textDescription, sortable: true, width: "300px" },
    { name: "htmlDescription", selector: r => r.htmlDescription,width: "200px"},
    { name: "image", selector: r => r.image ?? "N/A",width: "200px"},
    {
      name: "Action",
      cell: row => (
        <div className="space-x-2">
          <button onClick={() => onEdit(row)} className="text-blue-600">Edit</button>
          <button onClick={() => onDelete(row.productLine)} className="text-red-600">Delete</button>
        </div>
      )
    }
  ];

  return (
    <>
      <input
        placeholder="Search ProductLine..."
        className="border p-2 mb-2 rounded w-full md:w-1/3"
        onChange={e => onSearch(e.target.value)}d
        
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
