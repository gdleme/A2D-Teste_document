'use client';
import { CircularProgress } from '@mui/material';
import pdf from 'pdfjs';
import Helvetica from 'pdfjs/font/Helvetica';
import { type Dispatch, type SetStateAction, useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import { AddressesTable } from './components/AddressesTable';
import { BranchesTable } from './components/BranchesTable';
import { CnaesTable } from './components/CnaesTable';
import { CnpjStatusesTable } from './components/CnpjStatusesTable';
import { LicensesTable } from './components/LicensesTable';
import { Logo } from './components/Logo';
import { ManagementTable } from './components/ManagementTable';
import { NiresTable } from './components/NiresTable';
import { PurposesTable } from './components/PurposesTable';
import { ShareCapitalsTable } from './components/ShareCapitalsTable';

import { useGovernanceService } from '@/hooks/useGovernances';
import { cnpjFormatter } from '@/utils/cnpjFormatter';

interface PDFBuilderProps {
  readonly governance: {
    id: string;
    legalName: string;
    cnpj: string;
    status: string;
    constitutionAt: string;
    registrationAt: string;
    stateRegistration: string;
  };
  readonly setClose: Dispatch<SetStateAction<boolean>>;
}

export function PDFBuilder({ governance, setClose }: PDFBuilderProps) {
  const service = useGovernanceService();
  const [governanceExtract, setGovernanceExtract] = useState(null);
  const handleData = useCallback(async () => {
    try {
      const response = await service.getGovernanceExtract(governance.id);

      setGovernanceExtract(response);
    } catch {
      toast.error('Ocorreu um erro ao obter o extrato da Governança');

      setClose(true);
    }
  }, []);

  useEffect(() => {
    handleData();
  }, [handleData]);

  const render = useCallback(async () => {
    if (!governanceExtract) return;

    const doc = new pdf.Document({ padding: 2 * pdf.cm, paddingTop: 1 * pdf.cm, font: Helvetica });

    doc.footer().pageNumber(
      (curr, total) => {
        return curr + ' / ' + total;
      },
      { textAlign: 'center' }
    );

    const logo = await Logo();

    doc.cell().image(logo, { height: 2 * pdf.cm });

    doc.cell().text('Governança Societária', { fontSize: 20, lineHeight: 1.5 });

    doc
      .cell({ paddingBottom: 0.5 * pdf.cm })
      .text(`Extrato no dia: ${new Date().toLocaleDateString()}`, {
        fontSize: 10,
        color: 0x666666
      });

    const headerTable = doc.table({
      widths: [4 * pdf.cm, 3 * pdf.cm, null],
      borderColor: 0xd3d3d3,
      paddingTop: 1 * pdf.mm,
      borderWidth: 1,
      padding: 5
    });

    const headerTableTr = headerTable.header();

    headerTableTr.cell('CNPJ', { color: 0x666666 });

    headerTableTr.cell('Status', { color: 0x666666 });

    headerTableTr.cell('Razão Social', { color: 0x666666 });

    const headerTableTb = headerTable.row();

    headerTableTb.cell(cnpjFormatter(governance.cnpj));

    headerTableTb.cell(governance.status);

    headerTableTb.cell(governance.legalName);

    doc.cell({ padding: 0.5 * pdf.cm });

    const headerTableInfos = doc.table({
      widths: [null, null, null],
      borderColor: 0xd3d3d3,
      paddingTop: 1 * pdf.mm,
      borderWidth: 1,
      padding: 5
    });

    const headerTableInfosHeader = headerTableInfos.header({
      color: 0x666666
    });

    headerTableInfosHeader.cell('Constituição');

    headerTableInfosHeader.cell('Registro na Junta Comercial');

    headerTableInfosHeader.cell('Inscrição Estadual');

    const headerTableInfosRow = headerTableInfos.row();
    headerTableInfosRow.cell(new Date(governance.constitutionAt).toLocaleDateString());

    headerTableInfosRow.cell(new Date(governance.registrationAt).toLocaleDateString());

    headerTableInfosRow.cell(governance.stateRegistration);

    doc
      .cell({
        paddingTop: 1 * pdf.cm
      })
      .text('Históricos de alterações e implementações', { fontSize: 16 });

    CnpjStatusesTable(governanceExtract['cnpj_statuses'], doc, pdf);

    NiresTable(governanceExtract.nires, doc, pdf);

    ShareCapitalsTable(governanceExtract['share_capitals'], doc, pdf);

    AddressesTable(governanceExtract.addresses, doc, pdf);

    PurposesTable(governanceExtract.purposes, doc, pdf);

    CnaesTable(governanceExtract.cnaes, doc, pdf);

    ManagementTable(governanceExtract.management, doc, pdf);

    BranchesTable(governanceExtract.branches, doc, pdf);

    LicensesTable(governanceExtract.licenses, doc, pdf);

    const buf = await doc.asBuffer();
    const blob = new Blob([buf], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);

    const previewEl: HTMLObjectElement = document.getElementById('preview') as HTMLObjectElement;
    previewEl.data = url;
  }, [governanceExtract]);

  useEffect(() => {
    render();
  }, [render]);

  return governanceExtract ? (
    <object
      id="preview"
      type="application/pdf"
      style={{
        position: 'absolute',
        border: 0,
        height: '80%',
        width: '80%',
        marginLeft: 100,
        borderRadius: 6
      }}
    >
      <p>
        This browser does not support inline PDFs. Try out another browser (Chrome and Firefox
        should work).
      </p>
    </object>
  ) : (
    <div
      style={{
        color: 'white',
        fontSize: '1.6rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-around',
        alignItems: 'center',
        textAlign: 'center',
        height: 80,
        width: 100
      }}
    >
      Carregando
      <CircularProgress style={{ color: 'white' }} />
    </div>
  );
}
