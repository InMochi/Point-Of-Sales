import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportEmployee = (data) => {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Employees");
  XLSX.writeFile(wb, "employees.xlsx");
};

export const exportPDF = (data) => {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [["Code", "Name", "OfficeCode"]],
    body: data.map(o => [o.employeeNumber, o.firstName, o.officeCode])
  });
  doc.save("employees.pdf");
};
