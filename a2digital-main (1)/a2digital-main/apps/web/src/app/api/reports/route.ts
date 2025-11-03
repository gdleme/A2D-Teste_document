import fs from 'node:fs';
import { ReportsService } from '@a2digital/reports';

export async function POST(request: Request) {
  let response: any;
  const body = await request.json();
  const service = new ReportsService();

  if (body.type === 'XLSX') {
    response = await service.generateReportToXLSX({ data: body.data });
  }

  if (body.type.includes('PDF|VIEW')) {
    response = await service.generateReportToPDF({ data: body.data, type: 'VIEW' });
  }

  if (body.type === 'CSV') {
    response = await service.generateReportToCSV({ data: body.data });
  }

  const contentType = {
    XLSX: 'application/vnd.ms-excel',
    PDF: 'application/pdf',
    'PDF|VIEW': 'application/pdf',
    CSV: 'text/csv'
  };

  const contentDisposition = {
    XLSX: 'inline; filename="relatorio.xlsx"',
    PDF: 'inline; filename="relatorio.pdf"',
    'PDF|VIEW': 'inline; filename="relatorio.pdf"',
    CSV: 'inline; filename="relatorio.csv"'
  };

  return new Response(response.buffer, {
    status: 200,
    headers: {
      'Content-Type': contentType[body.type],
      'Content-Disposition': contentDisposition[body.type]
    }
  });
}
