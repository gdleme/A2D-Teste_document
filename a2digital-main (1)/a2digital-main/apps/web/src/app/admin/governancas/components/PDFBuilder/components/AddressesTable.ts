export function AddressesTable(addresses, doc, pdf) {
  if (!addresses.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('Endereço', { fontSize: 10, color: 0x666666 });

  const addressesTable = doc.table({
    widths: [2.3 * pdf.cm, null],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const addressesTableHeader = addressesTable.header({ color: 0x666666 });
  addressesTableHeader.cell('Data');
  addressesTableHeader.cell('Endereço Completo');

  addresses.forEach(({ operated_at: operatedAt, address }) => {
    const addressesTableRow = addressesTable.row();
    addressesTableRow.cell(new Date(operatedAt).toLocaleDateString());
    addressesTableRow.cell(address);
  });
}
