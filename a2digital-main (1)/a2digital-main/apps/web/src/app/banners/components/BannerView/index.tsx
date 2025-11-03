import { RenderConditional } from '@/components';
import type { Banner } from '@/schemas/Banner';
import * as S from './styles';

interface BannerViewProps {
  files?: Blob[];
  banner?: Banner;
  type: 'create' | 'update';
}
export function BannerView(props: BannerViewProps) {
  return (
    <S.Container>
      <S.PreviewTitle>Pré-visualização</S.PreviewTitle>

      <RenderConditional conditional={props.type === 'create'}>
        {props.files && (
          <>
            {props.files[0] && (
              <>
                {props.files[0].type.split('/')[0] === 'image' ? (
                  <S.PreviewImage src={URL.createObjectURL(props.files[0])} />
                ) : (
                  <video controls={true} style={{ width: '100%', height: 'auto' }}>
                    <source src={URL.createObjectURL(props.files[0])} type="video/mp4" />
                    Seu navegador não suporta o elemento de vídeo.
                  </video>
                )}
              </>
            )}
            {props.files[1] && (
              <>
                {props.files[1].type.split('/')[0] === 'image' ? (
                  <S.PreviewImage src={URL.createObjectURL(props.files[1])} />
                ) : (
                  <video controls={true} style={{ width: '100%', height: 'auto' }}>
                    <source src={URL.createObjectURL(props.files[1])} type="video/mp4" />
                    Seu navegador não suporta o elemento de vídeo.
                  </video>
                )}
              </>
            )}
          </>
        )}
      </RenderConditional>

      <RenderConditional conditional={props.type === 'update'}>
        {props.banner?.image && (
          <>
            {props.banner.image.type === 'png' ||
            props.banner.image.type === 'jpg' ||
            props.banner.image.type === 'jpeg' ? (
              <S.PreviewImage src={props.banner?.image?.url} />
            ) : (
              props.banner.image.type === 'mp4' && (
                <video controls={true} style={{ width: '100%', height: 'auto' }}>
                  <source src={props.banner?.image?.url} type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              )
            )}
          </>
        )}
      </RenderConditional>
    </S.Container>
  );
}
