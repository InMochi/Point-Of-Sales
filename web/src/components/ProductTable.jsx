import DataTable from "react-data-table-component";

export default function ProductTable({ data, onEdit, onDelete, onSearch }) {
  const columns = [
    { 
      name: "Code", 
      selector: r => r.productCode, 
      sortable: true, 
      width: "100px" 
    },
    { 
      name: "Name", 
      selector: r => r.productName, 
      sortable: true,
      wrap: true, 
      width: "150px"
    },
    { 
      name: "ProductLine", 
      selector: r => r.productLine, 
      sortable: true,
      width: "140px"
    },
    { 
      name: "Description", 
      selector: r => r.productDescription,
      wrap: true,
      grow: 2,   
      style: {
        fontSize: '12px',
        color: '#4B5563'
      }
    },
    { 
      name: "Stock", 
      selector: r => r.quantityInStock, 
      center: true,
      width: "80px" 
    },
    { 
      name: "Price", 
      selector: r => r.buyPrice,
      format: r => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(r.buyPrice),
      width: "130px"
    },
    { 
      name: "MSRP", 
      selector: r => r.MSRP,
      format: r => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(r.MSRP),
      width: "130px"
    },
    {
      name: "Action",
      cell: row => (
        <div className="flex space-x-3">
          <button onClick={() => onEdit(row)} className="text-blue-600 font-bold hover:underline">Edit</button>
          <button onClick={() => onDelete(row.productCode)} className="text-red-600 font-bold hover:underline">Delete</button>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      width: "120px"
    }
  ];

  return (
    <div className="">
      <input
        placeholder="Search Product Name or Description..."
        className="border p-2 mb-4 rounded w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        onChange={e => onSearch(e.target.value)}
      />

      <DataTable
        columns={columns}
        data={data}
        responsive
        highlightOnHover
        pointerOnHover
      />
    </div>
  );
}