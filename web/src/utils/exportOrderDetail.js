import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportOrderDetail = (data) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "OrdersDetail");
  XLSX.writeFile(wb, "details.xlsx");
};

export const exportPDF = (data) => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["OrderNumber", "ProductCode", "quantity", "orderLineNumber"]],
    body: data.map(o => [o.orderNumber, o.productCode, o.quantityEach, o.orderLineNumber])
  });
  doc.save("details.pdf");
};
