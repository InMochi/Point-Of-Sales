import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportOrder = (data) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Orders");
  XLSX.writeFile(wb, "orders.xlsx");
};

export const exportPDF = (data) => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["Recipe", "orderDate", "status", "BelongsTo"]],
    body: data.map(o => [o.orderNumber, o.orderDate, o.status, o.customerNumber])
  });
  doc.save("orders.pdf");
};
