/* eslint-disable @typescript-eslint/no-explicit-any */
import { BadRequestException, Injectable } from '@nestjs/common';
import * as XLSX from 'xlsx';

export interface SheetInfo {
  name: string;
  columns: string[];
  data?: string[][];
}

@Injectable()
export class XlsxService {
  async generateCsv(name: string, columns: string[], data?: string[]): Promise<Buffer> {
    const wb = XLSX.utils.book_new();

    const commonSheetData = [columns];

    if (data) {
      commonSheetData.push([...data]);
    }

    const ws = XLSX.utils.aoa_to_sheet(commonSheetData);

    XLSX.utils.book_append_sheet(wb, ws, name);

    const xlsxBuffer = XLSX.write(wb, { bookType: 'csv', type: 'buffer' });

    return xlsxBuffer;
  }

  async readFile(file: Express.Multer.File): Promise<any[]> {
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data = XLSX.utils.sheet_to_json(worksheet);

    if (data.length === 0) {
      throw new BadRequestException('Empty spreadsheet or in incorrect format');
    }

    return data;
  }

  async readFileWithMultipleTabs(file: Express.Multer.File): Promise<any[]> {
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });

    const sheetNames = workbook.SheetNames;

    const dataByTabs = sheetNames.map(async (sheetName) => {
      const worksheet = workbook.Sheets[sheetName];

      const data = XLSX.utils.sheet_to_json(worksheet);

      if (data.length === 0) {
        throw new BadRequestException(`Empty ${sheetName} tab spreadsheet or in incorrect format`);
      }

      return data;
    });

    return Promise.all(dataByTabs);
  }

  async generateExcelWithMultipleSheets(sheetInfoArray: SheetInfo[]): Promise<Buffer> {
    const wb = XLSX.utils.book_new();

    for (const sheetInfo of sheetInfoArray) {
      const { name, columns, data } = sheetInfo;

      const sheetData = [columns];

      if (data) {
        const colWidths: number[] = Array(columns.length).fill(0);

        const minWidths = columns.map((column) => {
          const titleLength = column.toString().length;
          const minWidthWithTitle = titleLength;

          return minWidthWithTitle;
        });

        for (const rowData of data) {
          for (let colIndex = 0; colIndex < rowData.length; colIndex++) {
            const cellValue = rowData[colIndex];
            const cellLength = cellValue?.toString().length || 10;
            colWidths[colIndex] = Math.max(colWidths[colIndex], cellLength);
          }
        }

        sheetData.push(...data);

        const colWidthsConfig = colWidths.map((width, index) => ({
          wch: Math.max(minWidths[index], width)
        }));

        const ws = XLSX.utils.aoa_to_sheet(sheetData);

        ws['!cols'] = colWidthsConfig;

        XLSX.utils.book_append_sheet(wb, ws, name);
      }
    }

    const xlsxBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' });

    return xlsxBuffer;
  }
}
