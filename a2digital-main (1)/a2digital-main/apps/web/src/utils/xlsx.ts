import * as XLSX from 'xlsx';

export function processExcelFile(file: File): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = (error) => {
      reject(new Error('Erro ao ler o arquivo Excel: ' + error));
    };

    reader.onload = (event) => {
      const data = event.target?.result;

      if (data) {
        try {
          const workbook = XLSX.read(data, { type: 'binary' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);

          resolve(jsonData);
        } catch (error) {
          reject(new Error('Erro ao processar os dados do Excel: ' + error));
        }
      } else {
        reject(new Error('Não foi possível ler o arquivo.'));
      }
    };

    reader.readAsArrayBuffer(file);
  });
}

export function parseExcelDate(excelDate: number) {
  const date = new Date((excelDate - (25567 + 2)) * 86400 * 1000);

  return date;
}
