import DataTable from "react-data-table-component";

export default function EmployeeTable({ data, onEdit, onDelete, onSearch }) {
  console.log("TABLE DATA:", data);

  const columns = [
    { name: "Code", selector: r => r.employeeNumber, sortable: true },
    { name: "FirstName", selector: r => r.firstName, sortable: true },
    { name: "OfficeCode", selector: r => r.officeCode},
    { name: "Manager", selector: r => r.reportsTo ?? "Nothing To Report"},
    {
      name: "Action",
      cell: row => (
        <div className="space-x-2">
          <button onClick={() => onEdit(row)} className="text-blue-600">Edit</button>
          <button onClick={() => onDelete(row.employeeNumber)} className="text-red-600">Delete</button>
        </div>
      )
    }
  ];

  return (
    <>
    
      <input
        placeholder="Search Employee or Office"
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
