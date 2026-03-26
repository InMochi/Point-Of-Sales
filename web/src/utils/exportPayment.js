import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportPayment = (data) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Payments");
  XLSX.writeFile(wb, "payments.xlsx");
};

export const exportPDF = (data) => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["OrderNumber", "Check", "paymentDate", "amount"]],
    body: data.map(o => [o.orderNumber, o.check, o.paymentDate, o.amount])
  });
  doc.save("payments.pdf");
};
