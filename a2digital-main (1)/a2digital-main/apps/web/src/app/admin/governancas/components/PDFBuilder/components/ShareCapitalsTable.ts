export function ShareCapitalsTable(shareCapitals, doc, pdf) {
  if (!shareCapitals.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('Capital Social', { fontSize: 10, color: 0x666666 });

  const shareCapitalsTable = doc.table({
    widths: [2.3 * pdf.cm, 2.3 * pdf.cm, null, null, null],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const shareCapitalsTableHeader = shareCapitalsTable.header({ color: 0x666666 });
  shareCapitalsTableHeader.cell('Data');
  shareCapitalsTableHeader.cell('Alteração');
  shareCapitalsTableHeader.cell('Valor da Alteração');
  shareCapitalsTableHeader.cell('Ações em Tesouraria');
  shareCapitalsTableHeader.cell('Capital Social');

  const formatCurrency = (currency: number | null) =>
    currency?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) || '-';

  shareCapitals.forEach(
    ({ operated_at: operatedAt, amount, stock, holdedStock, share_capital_type: operation }) => {
      const shareCapitalsTableRow = shareCapitalsTable.row();
      shareCapitalsTableRow.cell(new Date(operatedAt).toLocaleDateString());
      shareCapitalsTableRow.cell(operation === 'POSITIVE' ? 'Positiva' : 'Negativa');
      shareCapitalsTableRow.cell(formatCurrency(amount));
      shareCapitalsTableRow.cell(formatCurrency(stock));
      shareCapitalsTableRow.cell(formatCurrency(holdedStock));
    }
  );
}
