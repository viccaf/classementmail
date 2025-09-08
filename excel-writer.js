import XLSX from "xlsx";
import fs from "fs";

export function generateExcel(mails, outputPath = "/app/mails-classifies.xlsx") {
  const worksheet = XLSX.utils.json_to_sheet(mails);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Mails Classés");
  XLSX.writeFile(workbook, outputPath);
  return outputPath;
}
