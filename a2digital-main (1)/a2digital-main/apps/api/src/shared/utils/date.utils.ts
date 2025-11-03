export function formatDateToCustomFormat(date: Date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');

  return `${day}-${month}-${year}_${hours}_${minutes}_${seconds}`;
}

export function parseExcelDate(excelDate: number) {
  const date = new Date((excelDate - (25567 + 2)) * 86400 * 1000);

  return date;
}
