/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import { InputField, RadioButton, Title } from '@/components';
import { ContainerLayout } from '@/components/ContainerLayout';
import { TextFieldState } from '@/components/Inputs/InputFieldState';
import { Controller } from 'react-hook-form';
import { BannerButton } from '../components/BannerButton';
import { BannerModal } from '../components/BannerModal';
import { BannerSelectDate } from '../components/BannerSelectDate';
import { BannerView } from '../components/BannerView';
import * as S from './styles';
import { useCreateBanner } from './useCreateBanner';

export function CreateBannerClient() {
  const state = useCreateBanner();

  const file =
    state.form.watch('file') &&
    state.form
      .watch('file')
      .map((item) => item.name)
      .join(', ');

  return (
    <ContainerLayout
      breadCrumbs={[
        { name: 'Página inicial', link: '/' },
        { name: 'Marketing', link: '/banners/list' },
        { name: 'Nova mídia', link: '/banners/create' }
      ]}
    >
      <div>
        <Title style={{ marginBottom: 30 }}>Nova Mídia</Title>
        <S.ContainerMain>
          <S.Content>
            <S.ContainerForm>
              <InputField
                controlName="title"
                disabled={state.loading}
                error={state.titleError}
                style={{ width: '49rem' }}
                control={state.form.control}
                onReset={() => state.form.resetField('title')}
                label="Indique o nome da mídia a ser incluída"
                message="Indique um nome que facilite a busca por essa imagem."
              />

              <TextFieldState
                icon="upload"
                showIcon={true}
                controlName="file"
                value={file ? file : ''}
                error={state.fileError}
                disabled={state.loading}
                style={{ width: '49rem' }}
                label={!file ? 'Faça o upload da mídia.' : ''}
                onReset={() => !state.loading && state.refUploadImage.current.click()}
                message="O tamanho da mídia a ser incluído deve ser de até 264x672 pixels. A mídia ficará visível na tela inicial do usuário logado"
              />

              <Controller
                name="file"
                control={state.form.control}
                render={({ field }) => (
                  <S.UploadFile
                    type="file"
                    multiple={true}
                    ref={state.refUploadImage}
                    accept=".jpg, .jpeg, .png, .mp4"
                    onChange={(value) => field.onChange([...(value.target.files as any)])}
                  />
                )}
              />
              <InputField
                type="url"
                controlName="alt"
                error={state.altError}
                disabled={state.loading}
                style={{ width: '49rem' }}
                control={state.form.control}
                label="Informe o link se houver."
                onReset={() => state.form.resetField('alt')}
                message="Indique o link para onde quer que a imagem redirecione o usuário."
              />

              <Controller
                name="permanent"
                control={state.form.control}
                render={({ field }) => (
                  <S.ContainerPermanetBanner
                    style={{ opacity: state.loading ? 0.5 : 1 }}
                    onClick={() => !state.loading && field.onChange(!field.value)}
                  >
                    <RadioButton value={field.value} color="--green" />
                    <div>
                      <S.PermanentTitle>Mídia permanente</S.PermanentTitle>
                      <S.PermanentDescription>
                        Usada sempre que não haja outra publicação ativa.
                      </S.PermanentDescription>
                    </div>
                  </S.ContainerPermanetBanner>
                )}
              />

              <BannerSelectDate
                loading={state.loading}
                control={state.form.control}
                expirationDateError={state.expirationDateError}
                publicationDateError={state.publicationDateError}
              />

              <BannerButton
                type="create"
                loading={state.loading}
                onSubmit={state.handleSubmit}
                onCancel={state.handleCancel}
              />
            </S.ContainerForm>

            <BannerView type="create" files={state.form.watch('file') as Blob[]} />
          </S.Content>
        </S.ContainerMain>

        <BannerModal
          type="success"
          open={state.showCreateBannerModal}
          title="Mídia cadastrada com sucesso"
          onClose={state.handleCloseCreateBannerModal}
        />

        <BannerModal
          type="error"
          title={state.message}
          open={state.showErrorCreateBannerModal}
          onClose={state.handleCloseErrorCreateBannerModal}
        />
      </div>
    </ContainerLayout>
  );
}
