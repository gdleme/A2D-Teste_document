import React, { type ChangeEvent, useEffect, useRef, useState } from 'react';

import * as Styled from './styles';

import { RenderConditional } from '@/components';
import { ButtonIncludeIcon, DeleteIcon, DownloadIcon } from '@/components/Icon/Icons';
import {
  useHistoryGovernanceDocumentDelete,
  useHistoryGovernanceDocumentDownload,
  useHistoryGovernanceDocumentUpload
} from '@/hooks/useGovernances';
import { queryClient } from '@/providers';
import type { EGovernanceCategories } from '@/services/GovernanceService';

interface GovernanceIncludeFooterProps {
  files?: File[];
  maxFiles?: number;
  multiple?: boolean;
  disabled: boolean;
  success?: boolean;
  onClick: () => void;
  changeFiles: (files: File[]) => void;
}

export function GovernanceIncludeFooter(props: GovernanceIncludeFooterProps) {
  const { onClick, maxFiles = 5, multiple = false, changeFiles, files: initialFiles = [] } = props;

  const [files, setFiles] = useState<File[]>(() => initialFiles);

  const fileRef = useRef<HTMLInputElement | null>(null);

  function handleOnChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = event.target.files;

    if (selectedFiles) {
      const fileArray = Array.from(selectedFiles);

      setFiles((prev) => {
        const newFiles = fileArray.filter(
          (file) => !prev.some((existingFile) => existingFile.name === file.name)
        );

        const updatedFiles = [...prev, ...newFiles].slice(0, maxFiles);

        changeFiles(updatedFiles);

        return updatedFiles;
      });
    }
  }

  function handleDeleteDocument(index: number) {
    const newFiles = [...files];

    newFiles.splice(index, 1);

    setFiles(newFiles);
  }

  return (
    <Styled.Container>
      <RenderConditional conditional={maxFiles > 0}>
        <Styled.ContainerFiles>
          <input
            type="file"
            ref={fileRef}
            accept=".pdf"
            multiple={multiple}
            onChange={handleOnChange}
            style={{ display: 'none' }}
          />
          <Styled.Button
            onClick={() => fileRef.current.click()}
            disabled={files.length >= maxFiles || props.success}
          >
            Anexo
          </Styled.Button>
          {files.map((item, index) => (
            <Styled.File key={index}>
              {item.name}{' '}
              <DeleteIcon className="delete" onClick={() => handleDeleteDocument(index)} />
            </Styled.File>
          ))}
        </Styled.ContainerFiles>
      </RenderConditional>

      <RenderConditional conditional={maxFiles === 0}>
        <div style={{ flex: 1 }} />
      </RenderConditional>

      <RenderConditional conditional={!props.success}>
        <Styled.ButtonSave onClick={onClick} disabled={props.disabled}>
          <ButtonIncludeIcon /> Salvar inclusão
        </Styled.ButtonSave>
      </RenderConditional>
    </Styled.Container>
  );
}

interface GovernanceIncludeUpdateFooterProps {
  cnpj: string;
  maxFiles?: number;
  documents: any[];
  historyId: string;
  queryKey: string[];
  disabled?: boolean;
  onClick: () => void;
  category: EGovernanceCategories;
}

export function GovernanceIncludeUpdateFooter(props: GovernanceIncludeUpdateFooterProps) {
  const { maxFiles = 1, documents, historyId, onClick, category, cnpj, queryKey } = props;

  const fileRef = useRef<HTMLInputElement | null>(null);

  const [files, setFiles] = useState<any[]>(() => documents);

  const [option, setOption] = useState<'UPDATE' | 'DELETE' | 'NONE'>('NONE');

  const historyGovernanceDocumentUpload = useHistoryGovernanceDocumentUpload();

  const historyGovernanceDocumentDelete = useHistoryGovernanceDocumentDelete();

  const historyGovernanceDocumentDownload = useHistoryGovernanceDocumentDownload('');

  const hasDocuments = files.some(
    (file) => typeof file?.idNav === 'string' || typeof file?.id === 'string'
  );

  function handleOnChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = event.target.files;

    if (selectedFiles) {
      const fileArray = Array.from(selectedFiles);

      setOption('UPDATE');

      historyGovernanceDocumentUpload.mutate(
        { category, cnpj, historyId, file: fileArray[0] },
        {
          onSuccess: () => queryClient.invalidateQueries(queryKey)
        }
      );

      setFiles((prev) => {
        const newFiles = fileArray.filter(
          (file) => !prev.some((existingFile) => existingFile.name === file.name)
        );

        const updatedFiles = [...prev, ...newFiles].slice(0, maxFiles);

        return updatedFiles;
      });
    }
  }

  function handleDownloadDocument(documentId: string) {
    historyGovernanceDocumentDownload.mutate({ documentId, category: 'address', cnpj });
  }

  function handleDeleteDocument(documentId: string, index: number) {
    setOption('DELETE');

    if (hasDocuments) {
      const newFiles = [...files];

      newFiles.splice(index, 1);

      setFiles(newFiles);

      historyGovernanceDocumentDelete.mutate(
        { documentId, category, cnpj },
        { onSuccess: () => queryClient.invalidateQueries(queryKey) }
      );
    } else {
      const newFiles = [...files];

      newFiles.splice(index, 1);

      setFiles(newFiles);
    }
  }

  useEffect(() => {
    if (documents && option === 'NONE') {
      setFiles(documents);
    }
  }, [documents, option]);

  return (
    <Styled.Container>
      <RenderConditional conditional={maxFiles > 0}>
        <Styled.ContainerFiles>
          <input
            type="file"
            ref={fileRef}
            accept=".pdf"
            onChange={handleOnChange}
            style={{ display: 'none' }}
          />
          <Styled.Button
            onClick={() => fileRef.current.click()}
            disabled={files.length >= maxFiles}
          >
            Anexo
          </Styled.Button>

          <RenderConditional conditional={hasDocuments}>
            {files.map((item, index: number) => (
              <Styled.File key={index}>
                {item?.url?.replace(
                  /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}_/,
                  ''
                ) ??
                  item?.title?.replace(
                    /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}_/,
                    ''
                  )}
                <DeleteIcon
                  className="delete"
                  onClick={() => handleDeleteDocument(item.idNav ?? item.id, index)}
                />
                <DownloadIcon
                  className="download"
                  onClick={() => handleDownloadDocument(item.idNav ?? item.id)}
                />
              </Styled.File>
            ))}
          </RenderConditional>

          <RenderConditional conditional={!hasDocuments}>
            {files.map((item, index: number) => (
              <Styled.File key={index}>
                {item.name}
                <DeleteIcon
                  className="delete"
                  onClick={() => handleDeleteDocument(undefined, index)}
                />
              </Styled.File>
            ))}
          </RenderConditional>
        </Styled.ContainerFiles>
      </RenderConditional>

      <RenderConditional conditional={maxFiles === 0}>
        <div style={{ flex: 1 }} />
      </RenderConditional>

      <Styled.ButtonSave onClick={onClick} disabled={props.disabled}>
        <ButtonIncludeIcon /> Salvar edição
      </Styled.ButtonSave>
    </Styled.Container>
  );
}
