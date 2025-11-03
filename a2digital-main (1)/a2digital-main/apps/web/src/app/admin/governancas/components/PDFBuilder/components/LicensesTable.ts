export function LicensesTable(licenses, doc, pdf) {
  if (!licenses.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('Licenciamento', { fontSize: 10, color: 0x666666 });

  const licensesTable = doc.table({
    widths: [2.3 * pdf.cm, 2.5 * pdf.cm, null],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const licensesTableHeader = licensesTable.header({ color: 0x666666 });
  licensesTableHeader.cell('Data');
  licensesTableHeader.cell('Ação');
  licensesTableHeader.cell('Licença');

  licenses.forEach(({ date, operation, license }) => {
    const licensesTableRow = licensesTable.row();
    licensesTableRow.cell(new Date(date).toLocaleDateString());
    licensesTableRow.cell(operation);
    licensesTableRow.cell(license);
  });
}
