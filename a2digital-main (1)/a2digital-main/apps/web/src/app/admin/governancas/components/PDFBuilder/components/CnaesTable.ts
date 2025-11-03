export function CnaesTable(cnaes, doc, pdf) {
  if (!cnaes.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('Classificação Nacional das Atividades Econômicas', { fontSize: 10, color: 0x666666 });

  const cnaesTable = doc.table({
    widths: [2.3 * pdf.cm, 3 * pdf.cm, null],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const cnaesTableHeader = cnaesTable.header({ color: 0x666666 });
  cnaesTableHeader.cell('Data');
  cnaesTableHeader.cell('Código');
  cnaesTableHeader.cell('Descrição');

  cnaes.forEach(({ operated_at: operatedAt, cnae, code }) => {
    const cnaesTableRow = cnaesTable.row();
    cnaesTableRow.cell(new Date(operatedAt).toLocaleDateString());
    cnaesTableRow.cell(code);
    cnaesTableRow.cell(cnae);
  });
}
