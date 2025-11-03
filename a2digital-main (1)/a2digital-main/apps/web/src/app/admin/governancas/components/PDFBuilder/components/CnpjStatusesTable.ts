export function CnpjStatusesTable(cnpjStatuses, doc, pdf) {
  if (!cnpjStatuses.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('Status do CNPJ', { fontSize: 10, color: 0x666666 });

  const cnpjStatusesTable = doc.table({
    widths: [2.3 * pdf.cm, null],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const cnpjStatusesTableHeader = cnpjStatusesTable.header({ color: 0x666666 });
  cnpjStatusesTableHeader.cell('Data');
  cnpjStatusesTableHeader.cell('Status');

  cnpjStatuses.forEach(({ operated_at: operatedAt, status }) => {
    const cnpjStatusesTableRow = cnpjStatusesTable.row();
    cnpjStatusesTableRow.cell(new Date(operatedAt).toLocaleDateString());
    cnpjStatusesTableRow.cell(status);
  });
}
