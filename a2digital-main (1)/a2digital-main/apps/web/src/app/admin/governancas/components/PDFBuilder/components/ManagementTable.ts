import { cnpjFormatter } from '@/utils/cnpjFormatter';

export function ManagementTable(management, doc, pdf) {
  if (!management.length) return;

  doc.cell({ padding: 0.5 * pdf.cm });

  doc
    .cell({
      borderColor: 0xd3d3d3,
      borderWidth: 1,
      borderBottomWidth: -1,
      padding: 5,
      paddingTop: 1 * pdf.mm
    })
    .text('Titularidade e Gestão', { fontSize: 10, color: 0x666666 });

  const managementTable = doc.table({
    widths: [2.3 * pdf.cm, 2 * pdf.cm, 3.6 * pdf.cm, null, 3.6 * pdf.cm],
    fontSize: 10,
    borderColor: 0xd3d3d3,
    borderWidth: 1,
    padding: 5,
    paddingTop: 1 * pdf.mm
  });

  const managementTableHeader = managementTable.header({ color: 0x666666 });
  managementTableHeader.cell('Data');
  managementTableHeader.cell('Ação');
  managementTableHeader.cell('Perfil');
  managementTableHeader.cell('Nome');
  managementTableHeader.cell('CNPJ');

  management.forEach(({ date, operation, profile, name, cnpj }) => {
    const managementTableRow = managementTable.row();
    managementTableRow.cell(new Date(date).toLocaleDateString());
    managementTableRow.cell(operation);
    managementTableRow.cell(profile);
    managementTableRow.cell(name);
    managementTableRow.cell(cnpjFormatter(cnpj));
  });
}
