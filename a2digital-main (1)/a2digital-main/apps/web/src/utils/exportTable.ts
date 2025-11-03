import pdf from 'pdfjs';
import Helvetica from 'pdfjs/font/Helvetica';
import { exportToExcel } from 'react-json-to-excel';

const convertToCSV = (data: any) => {
  const header = Object.keys(data[0]).join(',');
  const rows = data.map((row) =>
    Object.values(row)
      .map((value) => `"${value}"`)
      .join(',')
  );

  return [header, ...rows].join('\n');
};

export const downloadCSV = async (data: any, fileName: string) => {
  if (data.length === 0) return;

  exportToExcel(data, fileName);
};

const convertToPDF = (data: any, title: string) => {
  const doc = new pdf.Document({
    padding: 10,
    paddingTop: pdf.cm,
    font: Helvetica
  });

  doc.cell().text(title, { fontSize: 20, lineHeight: 1.5 });

  doc
    .cell({ paddingBottom: 0.5 * pdf.cm })
    .text(`Extrato no dia: ${new Date().toLocaleDateString()}`, {
      fontSize: 10,
      color: 0x666666
    });

  const columnCount = Object.keys(data[0]).length;
  const widths = Array(columnCount).fill(
    (columnCount <= 4 ? 5 : columnCount >= 7 ? 2.8 : 3) * pdf.cm
  );

  const userTable = doc.table({
    widths,
    borderColor: 0xd3d3d3,
    paddingTop: 1 * pdf.mm,
    borderWidth: 1,
    padding: 5
  });

  const userTableHeader = userTable.header();

  Object.keys(data[0]).forEach((header) => {
    userTableHeader.cell(header, { color: 0x666666, padding: 10 });
  });

  data.forEach((row) => {
    const tableRow = userTable.row();
    Object.values(row).forEach((value) => {
      tableRow.cell(String(value));
    });
  });

  return doc;
};

export const downloadPDF = async (data: any, title: string, fileName: string) => {
  if (data.length === 0) return;

  const pdf = convertToPDF(data, title);

  const buf = await pdf.asBuffer();
  const blob = new Blob([buf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
