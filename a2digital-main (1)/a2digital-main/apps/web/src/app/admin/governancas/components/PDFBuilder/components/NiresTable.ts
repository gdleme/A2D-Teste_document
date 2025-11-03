export function NiresTable(nires, doc, pdf) {
  if (!nires.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('NIRE - Número de Identificação do Registro de Empresas', {
      fontSize: 10,
      color: 0x666666
    });

  const niresTable = doc.table({
    widths: [2.3 * pdf.cm, null],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const niresTableHeader = niresTable.header({ color: 0x666666 });
  niresTableHeader.cell('Data');
  niresTableHeader.cell('Número do NIRE');

  nires.forEach(({ operated_at: operatedAt, nire }) => {
    const niresTableRow = niresTable.row();
    niresTableRow.cell(new Date(operatedAt).toLocaleDateString());
    niresTableRow.cell(nire);
  });
}
