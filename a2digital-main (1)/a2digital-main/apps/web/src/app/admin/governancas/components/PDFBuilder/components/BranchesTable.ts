import { cnpjFormatter } from '@/utils/cnpjFormatter';

export function BranchesTable(branches, doc, pdf) {
  if (!branches.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('Filiais', { fontSize: 10, color: 0x666666 });

  const branchesTable = doc.table({
    widths: [2.3 * pdf.cm, 2.5 * pdf.cm, 3.7 * pdf.cm, null],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const branchesTableHeader = branchesTable.header({ color: 0x666666 });
  branchesTableHeader.cell('Data');
  branchesTableHeader.cell('Ação');
  branchesTableHeader.cell('CNPJ');
  branchesTableHeader.cell('Endereço');

  branches.forEach(({ date, operation, address, cnpj }) => {
    const branchesTableRow = branchesTable.row();
    branchesTableRow.cell(new Date(date).toLocaleDateString());
    branchesTableRow.cell(operation);
    branchesTableRow.cell(cnpjFormatter(cnpj));
    branchesTableRow.cell(address);
  });
}
