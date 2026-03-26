import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportProduct = (data) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Products");
  XLSX.writeFile(wb, "products.xlsx");
};

export const exportPDF = (data) => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["Code","ProductLine", "Description", "Stock",  "price" , "MSRP" ]],
    body: data.map(o => [o.productCode, o.productLine, o.productDescription, o.quantityInStock, o.buyPrice, o.MSRP])
  });
  doc.save("products.pdf");
};
