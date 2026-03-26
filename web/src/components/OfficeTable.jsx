import DataTable from "react-data-table-component";


export default function OfficeTable({ data, onEdit, onDelete , onSearch}) {


  const columns = [
    { name: "Code", selector: r => r.officeCode, sortable: true },
    { name: "City", selector: r => r.city, sortable: true },
    { name: "Phone", selector: r => r.phone },
    {
      name: "Action",
      cell: row => (
        <div className="space-x-2">
          <button onClick={() => onEdit(row)} className="text-blue-600">Edit</button>
          <button onClick={() => onDelete(row.officeCode)} className="text-red-600">Delete</button>
        </div>
      )
    }
  ];

  return (
    <>
      <input
        placeholder="Search O"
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
