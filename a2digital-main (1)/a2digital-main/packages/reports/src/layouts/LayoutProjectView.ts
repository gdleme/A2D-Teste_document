import { randomUUID } from 'node:crypto';
import path from 'node:path';
import type PDFKitDocument from 'pdfkit';
import { states } from './data';

export class LayoutProjectView {
  private doc: typeof PDFKitDocument = null;
  private backgroundColor = [
    '#FF5733',
    '#8D34F9',
    '#FF6D01',
    '#FBBC04',
    '#34A853',
    '#A642F4',
    '#4285F4'
  ];
  private status = [
    'A iniciar',
    'Em andamento',
    'Aguardando cliente',
    'Indeferido',
    'Concluído',
    'Suspenso',
    'Cancelado'
  ];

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

  private textRegular(title: string, fontSize: number, x?: number, y?: number, options?: any) {
    this.doc
      .fillColor(options?.color)
      .font('Roboto-Regular')
      .fontSize(fontSize)
      .text(title, x, y, options);
  }

  private card(cardY = 50) {
    const cardX = 30;
    const cardWidth = 540;
    const cardHeight = 320;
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

  private get calloutLinesPlugin() {
    return {
      id: randomUUID(),
      afterDatasetDraw(chart: any) {
        const { ctx, data: chartData } = chart;
        const meta = chart.getDatasetMeta(0);
        const dataset = chartData.datasets[0].data;
        const total = dataset.reduce((a: any, b: any) => a + b, 0);

        const leftLabels: any[] = [];
        const rightLabels: any[] = [];

        meta.data.forEach((arc: any, i: number) => {
          const value = dataset[i];
          if (value === 0) return;

          const radius = arc.outerRadius;
          const angle = (arc.startAngle + arc.endAngle) / 2;
          const x = arc.x + Math.cos(angle) * radius;
          const y = arc.y + Math.sin(angle) * radius;

          const offset = 20;
          const labelX = arc.x + Math.cos(angle) * (radius + offset);
          let labelY = arc.y + Math.sin(angle) * (radius + offset);

          const labelsArray = Math.cos(angle) >= 0 ? rightLabels : leftLabels;
          while (labelsArray.some((uY) => Math.abs(uY - labelY) < 12)) {
            labelY += Math.sin(angle) >= 0 ? 12 : -12;
          }
          labelsArray.push(labelY);

          ctx.save();
          ctx.setLineDash([1, 1]);
          ctx.fillStyle = 'black';
          ctx.strokeStyle = 'black';
          ctx.font = '9px Roboto';

          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(labelX, labelY);
          ctx.stroke();

          const percentage = ((value / total) * 100).toFixed(0) + '%';
          ctx.textAlign = Math.cos(angle) >= 0 ? 'left' : 'right';
          ctx.textBaseline = 'middle';
          ctx.fillText(`${chartData.labels[i]} ${percentage}`, labelX, labelY);

          ctx.restore();
        });
      }
    };
  }

  public async createMainPDF(data: GeneratePDFParams): Promise<{
    buffer: any;
    totalPage: number;
  }> {
    // biome-ignore lint/suspicious/noAsyncPromiseExecutor: <explanation>
    return new Promise(async (resolve) => {
      const chunks = [];

      const { footerImg, headerImg, logImg, robotoBold, robotoRegular } = this.getAssets();
      const PDFDocument = (await import('pdfkit')).default;
      const { ChartJSNodeCanvas } = await import('chartjs-node-canvas');

      this.doc = new PDFDocument({ margin: 40, size: 'A4' });
      this.doc.registerFont('Roboto-Bold', robotoBold);
      this.doc.registerFont('Roboto-Regular', robotoRegular);

      const chartJSNodeCanvas = new ChartJSNodeCanvas({ width: 600, height: 300 });
      chartJSNodeCanvas.registerFont(robotoRegular, { family: 'Roboto' });
      // Header e footer
      const drawHeaderFooter = () => {
        this.doc.image(headerImg, 0, 0, { width: this.doc.page.width });
        this.doc.image(footerImg, 0, this.doc.page.height - 90, { width: this.doc.page.width });
      };
      drawHeaderFooter();
      this.doc.on('pageAdded', () => drawHeaderFooter());
      // ====== Primeira página ======
      this.textBold(data.createdAt, 14, 0, this.doc.y + 10, { align: 'right' });
      this.doc.image(logImg, this.doc.x + 120, 400, { width: 300, align: 'center' });
      this.textBold(`Relatorio do projeto [${data.commercialTicket}]`, 24, 0, this.doc.y + 420, {
        align: 'center'
      });
      this.textBold(data.projectTitle, 16, this.doc.x, this.doc.y, { align: 'center' });
      this.doc.addPage();
      // ====== Segunda página ======
      this.textBold('Indíce', 28, 0, this.doc.y + 20, { align: 'center' });
      const gloss = [
        {
          title: 'Dashboard',
          value: 3,
          points:
            '....................................................................................................................'
        },
        {
          title: 'Comercial',
          value: 5,
          points:
            '.....................................................................................................................'
        },
        {
          title: 'Operacional',
          value: 6,
          points:
            '..................................................................................................................'
        }
        // {
        //   title: 'Finaceiro',
        //   value: 7,
        //   points:
        //     '........................................................................................................................................'
        // },
        // {
        //   title: 'Anexos',
        //   value: 8,
        //   points:
        //     '...........................................................................................................................................'
        // }
      ];

      for (const item of gloss) {
        this.textRegular(`${item.title + ' ' + item.points}`, 14, 40, undefined, {
          continued: true
        });
        this.textRegular(item.value.toString(), 12);
        this.doc.moveDown(0.5);
      }
      this.doc.addPage();
      // ====== Terceira página ======

      // Primeiro gráfico
      const { cardX, cardY } = this.card();
      this.textBold('Status de serviços', 16, cardX, cardY + 20, {
        align: 'center',
        color: 'black'
      });

      const pieChart = chartJSNodeCanvas.renderToBufferSync({
        type: 'pie',
        data: {
          labels: this.status,
          datasets: [{ data: data.graphicTasks, backgroundColor: this.backgroundColor }]
        },
        plugins: [this.calloutLinesPlugin],
        options: {
          layout: { padding: { top: 60, bottom: 50, right: 100 } },
          plugins: {
            legend: {
              display: true,
              position: 'left',
              labels: { color: 'black', font: { size: 10 } }
            }
          }
        }
      });
      this.doc.image(pieChart, this.doc.x, this.doc.y - 20, { fit: [600, 300] });
      // Segundo gráfico
      const { cardX: cardX2, cardY: cardY2 } = this.card(cardY + 330);
      this.textBold('Serviços por Periodo', 16, cardX2, cardY2 + 20, {
        align: 'center',
        color: 'black'
      });

      const doughnutChart = chartJSNodeCanvas.renderToBufferSync({
        type: 'pie',
        data: {
          labels: this.status,
          datasets: [{ data: data.graphicTasksPeriod, backgroundColor: this.backgroundColor }]
        },
        plugins: [this.calloutLinesPlugin],
        options: {
          layout: { padding: { top: 60, bottom: 50, right: 100 } },
          plugins: {
            legend: {
              display: true,
              position: 'left',
              labels: { color: 'black', font: { size: 10 } }
            }
          }
        }
      });

      this.doc.image(doughnutChart, this.doc.x, cardY2 + 20, { fit: [600, 300] });
      this.doc.addPage();
      // Terceiro gráfico
      this.textBold('Serviços por Estados', 16, this.doc.x, this.doc.y + 10, {
        align: 'center',
        color: 'black'
      });

      const barChart = await chartJSNodeCanvas.renderToBuffer({
        type: 'bar',
        data: {
          labels: data.graphicTasksServiceUF?.map((item) => `${item.id} : ${item.value}`),
          datasets: [
            {
              barThickness: 40,
              backgroundColor: '#FF6D01',
              data: data.graphicTasksServiceUF?.map((item) => item.value)
            }
          ]
        },
        options: {
          font: { family: 'Roboto' },
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { font: { size: 10 }, color: 'black' } },
            y: {
              ticks: { display: false },
              grid: { drawTicks: false },
              border: { display: false },
              title: {
                display: true,
                text: 'Quantidade de Serviços',
                font: { size: 12 },
                color: 'black'
              }
            }
          }
        }
      });
      this.doc.image(barChart, this.doc.x - 20, this.doc.y + this.doc.x, {
        fit: [550, 400],
        align: 'center'
      });

      this.doc.addPage();

      // ====== Quinta página ======
      this.textBold('Comercial', 28, 30, this.doc.y + 20, { align: 'center' });
      this.doc.text('').font('Roboto-Regular');
      this.doc.fontSize(10).table({
        position: { x: 30, y: this.doc.y },
        maxWidth: 540,
        columnStyles: { borderColor: '#f08019', border: 0.1 },
        data: [
          [
            {
              text: 'Proposta',
              textColor: 'white',
              backgroundColor: '#f08019'
            },
            {
              text: 'Solicitante',
              textColor: 'white',
              backgroundColor: '#f08019'
            },
            { backgroundColor: '#f08019', text: 'E-mail', textColor: 'white' },
            {
              align: 'center',
              textColor: 'white',
              text: 'Data de aprovação',
              backgroundColor: '#f08019'
            },
            {
              align: 'center',
              textColor: 'white',
              text: 'Valor da proposta',
              backgroundColor: '#f08019'
            },
            {
              align: 'center',
              textColor: 'white',
              text: 'Pagina Anexo',
              backgroundColor: '#f08019'
            }
          ],
          ...data.commercialData.map(
            (item) =>
              [
                item.proposal,
                item.name,
                item.email,
                { align: 'center', text: item.approvedAt },
                { align: 'center', text: item.totalValue },
                {
                  align: 'center',
                  text: item.document
                    ? item.document.includes('http')
                      ? '0'
                      : String(item.document)
                    : ''
                }
              ] as any[]
          )
        ]
      });

      this.textBold('Operacional', 28, 30, this.doc.y + 20, { align: 'center' });

      const operationalDataTable = data.operationalData.flatMap((scope, scopeIndex) => [
        [
          {
            text: 'Pacote',
            backgroundColor: '#f08019',
            textColor: 'white',
            font: { size: 10, family: 'Roboto-Bold' }
          },
          {
            text: scope.title,
            backgroundColor: '#f08019',
            textColor: 'white',
            colSpan: 4,
            font: { size: 10, family: 'Roboto-Regular' }
          }
        ],
        [{ colSpan: 5, text: 'space', textColor: 'white', backgroundColor: 'white' }],
        ...scope.tasks.flatMap((task, taskIndex) => [
          [
            { text: 'Serviço', font: { src: 'Roboto-Bold' } },
            {
              text: task.title,
              colSpan: 4
            }
          ],
          [
            { text: 'Status', font: { src: 'Roboto-Bold' } },
            { text: 'Protocolo', font: { src: 'Roboto-Bold' } },
            { text: 'Histórico', font: { src: 'Roboto-Bold' } },
            { text: 'Data de aprovação', align: 'center', font: { src: 'Roboto-Bold' } },
            { text: 'Pagina Anexo', align: 'center', font: { src: 'Roboto-Bold' } }
          ],
          ...task.pendencies.map(
            (pendency) =>
              [
                pendency.status,
                pendency.protocol,
                pendency.title,
                { align: 'center', text: pendency.approvalDate },
                {
                  align: 'center',
                  text: pendency.document
                    ? pendency.document.includes('http')
                      ? '0'
                      : String(pendency.document)
                    : ''
                }
              ] as any
          ),
          scope.tasks.length - 1 === taskIndex
            ? []
            : [{ colSpan: 5, text: 'space', textColor: 'white', backgroundColor: 'white' }]
        ]),
        scopeIndex === data.operationalData.length - 1
          ? []
          : [{ colSpan: 5, text: 'space', textColor: 'white', backgroundColor: 'white' }]
      ]);

      const spaceIndexes: number[] = [];
      operationalDataTable.forEach((row, idx) => {
        if (row[0]?.text === 'space') {
          spaceIndexes.push(idx);
        }
      });

      this.doc.font('Roboto-Regular', 10).table({
        maxWidth: 540,
        position: { x: 30, y: this.doc.y },
        columnStyles: { borderColor: '#f08019', border: 0.1 },
        rowStyles: (i) => {
          if (spaceIndexes.includes(i)) {
            return { borderColor: 'white', border: { top: 0, bottom: 0 } };
          }
        },
        data: operationalDataTable
      });

      this.doc.on('data', (chunk) => chunks.push(chunk));

      this.doc.on('end', () =>
        resolve({ buffer: Buffer.concat(chunks), totalPage: this.doc.bufferedPageRange().start })
      );
      this.doc.end();
    });
  }
}

type GeneratePDFParams = {
  createdAt: string;
  projectTitle?: string;
  graphicTasks: number[];
  commercialTicket?: string;
  graphicTasksPeriod: number[];
  graphicTasksServiceUF: { id: string; value: number }[];
  commercialData?: {
    name: string;
    email: string;
    proposal: string;
    approvedAt: string;
    totalValue: string;
    document?: string | null;
  }[];
  operationalData?: {
    title: string;
    tasks: {
      title: string;
      pendencies: {
        status: string;
        protocol: string;
        title: string;
        approvalDate: string;
        document?: string | null;
      }[];
    }[];
  }[];
};
