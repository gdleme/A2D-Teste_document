'use client';
import { InputField } from '@/components';
import { ContainerLayout } from '@/components/ContainerLayout';
import type { Banner } from '@/schemas/Banner';
import { BannerButton } from '../components/BannerButton';
import { BannerModal } from '../components/BannerModal';
import { BannerSelectDate } from '../components/BannerSelectDate';
import { BannerView } from '../components/BannerView';
import * as S from './styles';
import { useUpdateBannerClient } from './useUpdateBannerClient';

interface UpdateBannerClientProps {
  banner: Banner;
}
export default function UpdateBannerClient(props: UpdateBannerClientProps) {
  const state = useUpdateBannerClient(props.banner);

  return (
    <ContainerLayout
      breadCrumbs={[
        { name: 'Página inicial', link: '/' },
        { name: 'Marketing', link: '/banners/list' },
        { name: 'Edição', link: '/banners/' + props.banner.id }
      ]}
    >
      <S.Main>
        <S.HeaderTitle>Edição de Mídia</S.HeaderTitle>
        <S.Content>
          <S.ContainerForm>
            <InputField
              label="Nome"
              controlName="title"
              onReset={() => {}}
              disabled={state.loading}
              style={{ width: '49rem' }}
              control={state.form.control}
              message="Indique um nome que facilite a busca por essa imagem."
              readOnly={true}
            />

            <InputField
              label="Midia"
              icon="checking"
              controlName="file"
              onReset={() => {}}
              disabled={state.loading}
              style={{ width: '49rem' }}
              control={state.form.control}
              message="A mídia será apresentada na tela inicial do usuário logado."
              readOnly={true}
            />
            <InputField
              type="url"
              label="Link"
              controlName="alt"
              error={state.altError}
              disabled={state.loading}
              style={{ width: '49rem' }}
              control={state.form.control}
              onReset={() => state.form.resetField('alt')}
              message="Indique o link para onde quer que a imagem redirecione o usuário."
            />

            <BannerSelectDate
              loading={state.loading}
              control={state.form.control}
              expirationDateError={state.expirationDateError}
              publicationDateError={state.publicationDateError}
            />
          </S.ContainerForm>

          <BannerView banner={props.banner} type="update" />
        </S.Content>

        <BannerButton
          type="update"
          loading={state.loading}
          onCancel={state.handleBack}
          onSubmit={state.handleUpdateBanner}
          onDelete={state.handleConfirmDeleteBanner}
        />
      </S.Main>

      <BannerModal
        type="success"
        title="Edição salva com sucesso"
        open={state.showUpdateBannerModal}
        onClose={state.handleUpdateBannerModal}
      />

      <BannerModal
        type="error"
        title={state.message}
        open={state.showErrorUpdateBannerModal}
        onClose={state.handleCloseErrorUpdateBannerModal}
      />

      <BannerModal
        type="delete"
        loading={state.deleteLoading}
        onSubmit={state.handleDeleteBanner}
        open={state.showConfirmDeleteBannerModal}
        title="Confirma a exclusão de marketing?"
        onClose={state.handleConfirmDeleteBannerModal}
      />

      <BannerModal
        type="error"
        title={state.message}
        open={state.showErrorDeleteBanner}
        onClose={state.handleCloseErrorDeleteBannerModal}
      />

      <BannerModal
        type="error"
        open={state.showSuccessDeleteBanner}
        title="Marketing excluído com sucesso."
        onClose={state.handleCloseSuccessDeleteBannerModal}
      />
    </ContainerLayout>
  );
}
