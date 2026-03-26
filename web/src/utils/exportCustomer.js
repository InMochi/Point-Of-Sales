import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportCustomer = (data) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Customers");
  XLSX.writeFile(wb, "Customers.xlsx");
};

export const exportPDF = (data) => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["customerNumber", "Name", "city"]],
    body: data.map(o => [o.customerNumber, o.customerName, o.city])
  });
  doc.save("customers.pdf");
};
