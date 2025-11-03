import fs from 'node:fs/promises';
import path from 'node:path';
import axios from 'axios';
import { stringify } from 'csv-stringify/sync';
import xlsx from 'json-as-xlsx';
import { PDFDocument } from 'pdf-lib';
import puppeteer from 'puppeteer';
import { LayoutProjectView } from '../layouts/LayoutProjectView';
import type { IReportService } from './IReports.service';

export class ReportsService implements IReportService {
  private async getAssets(template: string) {
    const basePath = path.resolve(process.cwd(), '../../packages/reports/assets');

    const logoImagePath = path.resolve(basePath, 'images/logo.png');
    const footerImagePath = path.resolve(basePath, 'images/footer.png');
    const headerImagePath = path.resolve(basePath, 'images/header.png');
    const cssPath = path.resolve(basePath, `templates/${template}/styles.css`);
    const templatePath = path.resolve(basePath, `templates/${template}/index.html`);

    const logoImage = await fs.readFile(logoImagePath, 'base64');
    const footerImage = await fs.readFile(footerImagePath, 'base64');
    const headerImage = await fs.readFile(headerImagePath, 'base64');

    return { templatePath, cssPath, headerImage, logoImage, footerImage };
  }

  public async generateReportToPDF({ data, type }: IReportService.GenerateReportToPDFParams) {
    if (type === 'VIEW') {
      const documents = [];

      const temporaryLayoutProjectView = new LayoutProjectView();

      const { totalPage } = await temporaryLayoutProjectView.createMainPDF(data);

      let totalPages = totalPage;

      for await (const commercial of data.commercialData) {
        if (commercial.document) {
          const buffer = await this.downloadHubSportDocument(commercial.document);

          const docPDF = await PDFDocument.load(buffer as any);

          documents.push(docPDF);

          const currentPages = docPDF.getPageCount();

          const newPages = [];
          for (let i = totalPages + 1; i <= totalPages + currentPages; i++) {
            newPages.push(i);
          }

          commercial.document = newPages.join(', ');
          totalPages += currentPages;
        }
      }

      for await (const operational of data.operationalData) {
        for await (const task of operational.tasks) {
          for await (const pendency of task.pendencies) {
            if (pendency.document) {
              const buffer = await this.downloadDocument(pendency.document);

              const docPDF = await PDFDocument.load(buffer as any);

              documents.push(docPDF);

              const currentPages = docPDF.getPageCount();

              const newPages = [];
              for (let i = totalPages + 1; i <= totalPages + currentPages; i++) {
                newPages.push(i);
              }

              pendency.document = newPages.join(', ');
              totalPages += currentPages;
            }
          }
        }
      }

      const { buffer: mainBuffer } = await temporaryLayoutProjectView.createMainPDF(data);

      const pdfHTML = await PDFDocument.load(mainBuffer);
      const pdfFinal = await PDFDocument.create();

      const htmlPages = await pdfFinal.copyPages(
        pdfHTML,
        Array.from({ length: pdfHTML.getPageCount() }, (_, i) => i)
      );

      for (const page of htmlPages) {
        pdfFinal.addPage(page);
      }

      for await (const document of documents) {
        const pdfPages = await pdfFinal.copyPages(
          document,
          Array.from({ length: document.getPageCount() }, (_, i) => i)
        );
        for (const page of pdfPages) {
          pdfFinal.addPage(page);
        }
      }

      const finalBuffer = await pdfFinal.save();

      return { buffer: finalBuffer };
    }
    if (type === 'DASHBOARD') {
      const files = await this.getAssets('dashboard');
      const css = await fs.readFile(files.cssPath, 'utf-8');
      let html = await fs.readFile(files.templatePath, 'utf-8');

      html = html.replace('</head>', `<style>${css}</style></head>`);
      html = html.replace('{{totalTasks}}', data.totalTasks.toString());
      html = html.replace('{{totalProjects}}', data.totalProjects.toString());
      html = html.replace('{{totalCompanies}}', data.totalCompanies.toString());
      html = html.replace('{{totalOpenProjects}}', data.projectStatus.open.toString());
      html = html.replace('{{totalInProgressProjects}}', data.projectStatus.inProgress.toString());
      html = html.replace('{{totalCompletedProjects}}', data.projectStatus.completed.toString());
      html = html.replace('{{totalOpenTasks}}', data.graphicTasks[0].toString());
      html = html.replace('{{totalInProgressTasks}}', data.graphicTasks[1].toString());
      html = html.replace('{{totalWaitingCustomerTasks}}', data.graphicTasks[2].toString());
      html = html.replace('{{totalIndefiridTasks}}', data.graphicTasks[3].toString());
      html = html.replace('{{totalCompletedTasks}}', data.graphicTasks[4].toString());
      html = html.replace('{{totalRejectedTasks}}', data.graphicTasks[5].toString());
      html = html.replace('{{totalCanceledTasks}}', data.graphicTasks[6].toString());
      html = html.replace('{{tasksStatus}}', JSON.stringify(data.graphicTasks));
      html = html.replace('{{tasksStatusByPeriod}}', JSON.stringify(data.graphicTasksPeriod));
      html = html.replace('{{tasksStatusByServiceUF}}', JSON.stringify(data.graphicTasksServiceUF));

      const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      const page = await browser.newPage();

      await page.setContent(html, { waitUntil: 'networkidle0' });
      const buffer = await page.pdf({
        format: 'A4',
        printBackground: true,
        displayHeaderFooter: true,
        margin: { top: '80px', bottom: '100px', left: '20px', right: '20px' },
        headerTemplate: `<img src="data:image/png;base64,${files.headerImage}"  style="width:100%; height:65px; margin-top: -20px"/>`,
        footerTemplate: `<img src="data:image/png;base64,${files.footerImage}"  style="width:100%; height:120px; margin-bottom: -26px"/>`
      });

      await browser.close();
      return { buffer };
    }
  }

  public async generateReportToXLSX({ data, settings }: IReportService.GenerateReportToXLSXParams) {
    const buffer = xlsx(data, {
      ...settings,
      writeOptions: { type: 'buffer', bookType: 'xlsx' }
    });

    return { buffer };
  }

  public async generateReportToCSV({ data = [] }: IReportService.GenerateReportToCSVParams) {
    if (!data || data.length === 0) {
      throw new Error('No data provided to generate CSV.');
    }

    const headers = Object.keys(data[0]);

    const records = data.map((row) => headers.map((header) => row[header]));

    const csvString = stringify([headers, ...records]);

    const buffer = Buffer.from(csvString, 'utf-8');

    return { buffer };
  }

  private async downloadDocument(url: string) {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const buffer = Buffer.from(response.data, 'binary');

    return buffer;
  }

  private async downloadHubSportDocument(documentPageUrl: string): Promise<Buffer> {
    let url = '';
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.goto(documentPageUrl, { waitUntil: 'networkidle2' });
    page.on('response', async (response) => {
      const contentType = response.headers()['content-type'] || '';
      if (contentType.includes('application/pdf') && response.status() === 200) {
        url = response.url();
      }
    });
    await page.click('.hs-download__button');
    await new Promise((resolve) => setTimeout(resolve, 5000));
    await browser.close();
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const buffer = Buffer.from(response.data, 'binary');

    return buffer;
  }
}
