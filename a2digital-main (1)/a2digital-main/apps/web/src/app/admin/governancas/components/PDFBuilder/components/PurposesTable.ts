export function PurposesTable(purposes, doc, pdf) {
  if (!purposes.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('Objeto Social', { fontSize: 10, color: 0x666666 });

  const purposesTable = doc.table({
    widths: [2.3 * pdf.cm, null],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const purposesTableHeader = purposesTable.header({ color: 0x666666 });
  purposesTableHeader.cell('Data');
  purposesTableHeader.cell('Descrição');

  purposes.forEach(({ operated_at: operatedAt, purpose }) => {
    const purposesTableRow = purposesTable.row();
    purposesTableRow.cell(new Date(operatedAt).toLocaleDateString());
    purposesTableRow.cell(purpose);
  });
}
