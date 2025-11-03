import fs from 'node:fs';
import path from 'node:path';
import type PDFKitDocument from 'pdfkit';
import { status } from './data';
export class LayoutProjectDashboard {
  private doc: typeof PDFKitDocument = null;

  private getAssets() {
    const basePath = path.resolve(process.cwd(), '../../packages/reports/assets');

    const logImg = path.resolve(basePath, 'images/logo.png');
    const footerImg = path.resolve(basePath, 'images/footer.png');
    const headerImg = path.resolve(basePath, 'images/header.png');
    const robotoRegular = path.join(basePath, 'fonts/Roboto-Regular.ttf');
    const robotoBold = path.join(basePath, 'fonts/Roboto-Bold.ttf');

    return { headerImg, footerImg, logImg, robotoRegular, robotoBold };
  }

  private textBold(title: string, fontSize: number, x?: number, y?: number, options?: any) {
    this.doc
      .fillColor(options?.color)
      .font('Roboto-Bold')
      .fontSize(fontSize)
      .text(title, x, y, options);
  }

  private card(cardY = 50, cardX = 50, cardWidth = 160, cardHeight = 120) {
    const shadowSize = 2;
    const shadowColor = '#cccccc';

    this.doc
      .rect(cardX - shadowSize, cardY - shadowSize, cardWidth + shadowSize * 2, shadowSize)
      .fill(shadowColor);
    this.doc
      .rect(cardX - shadowSize, cardY + cardHeight, cardWidth + shadowSize * 2, shadowSize)
      .fill(shadowColor);
    this.doc.rect(cardX - shadowSize, cardY, shadowSize, cardHeight).fill(shadowColor);
    this.doc.rect(cardX + cardWidth, cardY, shadowSize, cardHeight).fill(shadowColor);
    this.doc.rect(cardX, cardY, cardWidth, cardHeight).fill('#ffffff');

    return { cardX, cardY, cardWidth, cardHeight };
  }

  private textRegular(title: string, fontSize: number, x?: number, y?: number, options?: any) {
    this.doc
      .fillColor(options?.color)
      .font('Roboto-Regular')
      .fontSize(fontSize)
      .text(title, x, y, options);
  }

  private get percentagePlugin() {
    return {
      id: 'percentagePlugin',
      afterDatasetDraw(chart) {
        const { ctx } = chart;
        const dataset = chart.data.datasets[0];
        const meta = chart.getDatasetMeta(0);
        const total = dataset.data.reduce((a, b) => a + b, 0);

        meta.data.forEach((arc, i) => {
          const value = dataset.data[i];
          if (!value) return;

          const percentage = ((value / total) * 100).toFixed(1) + '%';
          const { x, y } = arc.tooltipPosition();

          ctx.save();
          ctx.fillStyle = 'white';
          ctx.font = '14px Arial';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(percentage, x, y);
          ctx.restore();
        });
      }
    };
  }

  public async createMainPDF(data: GeneratePDFParams): Promise<{ buffer: any }> {
    const colors = ['#FF5733', '#8D34F9', '#FF6D01', '#FBBC04', '#34A853', '#A642F4', '#4285F4'];

    // biome-ignore lint/suspicious/noAsyncPromiseExecutor: <explanation>
    return new Promise(async (resolve) => {
      const chunks = [];
      const { footerImg, headerImg, robotoBold, robotoRegular } = this.getAssets();

      const PDFDocument = (await import('pdfkit')).default;
      const { ChartJSNodeCanvas } = await import('chartjs-node-canvas');

      this.doc = new PDFDocument({ margin: 40, size: 'A4' });
      this.doc.registerFont('Roboto-Regular', robotoRegular);
      this.doc.registerFont('Roboto-Bold', robotoBold);

      const chartJSNodeCanvas = new ChartJSNodeCanvas({ width: 800, height: 400 });
      chartJSNodeCanvas.registerFont(robotoRegular, { family: 'Roboto' });
      const drawHeaderFooter = () => {
        this.doc.image(headerImg, 0, 0, { width: this.doc.page.width });
        this.doc.image(footerImg, 0, this.doc.page.height - 90, { width: this.doc.page.width });
      };
      drawHeaderFooter();
      this.doc.on('pageAdded', () => drawHeaderFooter());

      // ====== Primeira página ======
      const { cardY, cardX } = this.card();
      this.textBold('Fontes Pagadoras', 16, cardX + 10, cardY + 10, { color: '#667085' });
      this.textBold(data.totalCompanies.toString(), 26, cardX + 10, cardY + 85, {
        color: '#F08019'
      });

      const { cardY: cardY2, cardX: cardX2 } = this.card(cardY, cardX + 175);
      this.textBold('Projetos', 16, cardX2 + 10, cardY2 + 10, { color: '#667085' });
      this.textRegular(`A iniciar ${data.projectStatus.open}`, 9, cardX2 + 106, cardY2 + 80, {
        color: 'black'
      });
      this.textRegular(
        `Em andamento ${data.projectStatus.inProgress}`,
        9,
        cardX2 + 78,
        cardY2 + 92,
        { color: 'black' }
      );
      this.textRegular(`Concluído ${data.projectStatus.completed}`, 9, cardX2 + 100, cardY2 + 105, {
        color: 'black'
      });
      this.textBold(data.totalProjects.toString(), 26, cardX2 + 10, cardY2 + 85, {
        color: '#F08019'
      });

      const { cardY: cardY3, cardX: cardX3 } = this.card(cardY, cardX2 + 175);
      this.textBold('Serviços', 16, cardX3 + 10, cardY3 + 10, { color: '#667085' });
      this.textRegular(`A iniciar ${data.graphicTasks[0]}`, 9, cardX3 + 102, cardY3 + 38, {
        color: 'black'
      });
      this.textRegular(`Em andamento ${data.graphicTasks[1]}`, 9, cardX3 + 74, cardY3 + 50, {
        color: 'black'
      });
      this.textRegular(`Aguardando Cliente ${data.graphicTasks[2]}`, 9, cardX3 + 55, cardY3 + 74, {
        color: 'black'
      });
      this.textRegular(`Indeferido ${data.graphicTasks[3]}`, 9, cardX3 + 95, cardY3 + 62, {
        color: 'black'
      });

      this.textRegular(`Concluído ${data.graphicTasks[4]}`, 9, cardX3 + 94, cardY3 + 86, {
        color: 'black'
      });
      this.textRegular(`Suspenso ${data.graphicTasks[5]}`, 9, cardX3 + 95, cardY3 + 98, {
        color: 'black'
      });
      this.textRegular(`Cancelado ${data.graphicTasks[6]}`, 9, cardX3 + 92, cardY3 + 108, {
        color: 'black'
      });
      this.textBold(data.totalTasks.toString(), 26, cardX3 + 10, cardY3 + 85, { color: '#F08019' });

      const { cardY: cardY4, cardX: cardX4 } = this.card(cardY3 + 150, 50, 500, 280);
      this.textBold('Serviços por status', 12, cardX4, cardY4 + 10, {
        align: 'center',
        color: 'black'
      });
      const doughnutChart = await chartJSNodeCanvas.renderToBuffer({
        type: 'pie',
        data: {
          labels: status,
          datasets: [{ data: data.graphicTasks, backgroundColor: colors }]
        },
        plugins: [this.percentagePlugin],
        options: {
          layout: { padding: 70 },
          plugins: {
            legend: {
              display: true,
              position: 'right',
              labels: {
                color: 'black',
                font: { family: 'Roboto', size: 14 },
                generateLabels: (chart) => {
                  const data = chart.data;
                  return data.labels?.map((label, i) => {
                    const value = data.datasets[0].data[i];
                    return {
                      text: `${label}: ${value}`,
                      fillStyle: data.datasets[0].backgroundColor[i]
                    };
                  });
                }
              }
            }
          }
        }
      });
      this.doc.image(doughnutChart, this.doc.x - 60, cardY4, { fit: [600, 400] });
      // Segundo gráfico
      const { cardX: cardX5, cardY: cardY5 } = this.card(cardY4 + 300, 50, 500, 280);
      this.textBold('Serviços por periodo', 12, cardX5, cardY5 + 10, {
        align: 'center',
        color: 'black'
      });

      const doughnutChart2 = await chartJSNodeCanvas.renderToBuffer({
        type: 'pie',
        data: {
          labels: status,
          datasets: [{ backgroundColor: colors, data: data.graphicTasksPeriod }]
        },
        plugins: [this.percentagePlugin],
        options: {
          layout: { padding: 70 },
          plugins: {
            legend: {
              display: true,
              position: 'right',
              labels: {
                color: 'black',
                font: { family: 'Roboto', size: 14 },
                generateLabels: (chart) => {
                  const data = chart.data;
                  return data.labels?.map((label, i) => {
                    const value = data.datasets[0].data[i];
                    return {
                      text: `${label}: ${value}`,
                      fillStyle: data.datasets[0].backgroundColor[i]
                    };
                  });
                }
              }
            }
          }
        }
      });

      this.doc.image(doughnutChart2, this.doc.x - 60, cardY5, { fit: [600, 400] });
      this.doc.addPage();
      // ====== Terceira página ======
      this.textBold('Serviços por estados', 12, this.doc.x + 20, this.doc.y, {
        align: 'center',
        color: 'black'
      });
      const barChart = await chartJSNodeCanvas.renderToBuffer({
        type: 'bar',
        data: {
          labels: data.graphicTasksServiceUF.map((task) => `${task.id}: ${task.value}`),
          datasets: [
            {
              barThickness: 40,
              backgroundColor: '#FF6D01',
              data: data.graphicTasksServiceUF.map((task) => task.value)
            }
          ]
        },
        options: {
          font: { family: 'Roboto' },
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { font: { family: 'Roboto', size: 14 }, color: 'black' } },
            y: {
              ticks: { display: false },
              grid: { drawTicks: false },
              border: { display: false },
              title: {
                display: true,
                text: 'Quantidade de Serviços',
                font: { family: 'Roboto', size: 14 },
                color: 'black'
              }
            }
          }
        }
      });
      this.doc.image(barChart, this.doc.x + 10, this.doc.y + 50, {
        fit: [500, 300],
        align: 'center'
      });

      this.doc.on('data', (chunk) => chunks.push(chunk));

      this.doc.on('end', () => resolve({ buffer: Buffer.concat(chunks) }));
      this.doc.end();
    });
  }
}

type GeneratePDFParams = {
  createdAt: string;
  totalTasks?: number;
  totalProjects?: number;
  totalCompanies?: number;
  graphicTasks: number[];
  graphicTasksPeriod: number[];
  graphicTasksServiceUF: { id: string; value: number }[];
  projectStatus?: { open: number; inProgress: number; completed: number };
};

async function generatePDF(data: GeneratePDFParams) {
  const service = new LayoutProjectDashboard();
  const mainPDF = await service.createMainPDF(data);

  return mainPDF.buffer;
}

export const layoutProjectDashboard = { generatePDF };
