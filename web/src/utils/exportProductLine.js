import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportProductLine = (data) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "ProductLines");
  XLSX.writeFile(wb, "productlines.xlsx");
};

export const exportPDF = (data) => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["Code","text", "html", "image", ]],
    body: data.map(o => [o.productLine, o.textDescription, o.htmlDescription, o.image,])
  });
  doc.save("productLines.pdf");
};
