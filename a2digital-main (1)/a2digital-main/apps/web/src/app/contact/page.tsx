'use client';

import { Button, InputField, RenderConditional } from '@/components';

import { useContact } from './useContact';

import { ContainerLayout } from '@/components/ContainerLayout';
import * as S from './styles';

export default function ContactClient() {
  const state = useContact();

  return (
    <S.Container>
      <ContainerLayout
        breadCrumbs={[
          { name: 'Página inicial', link: '/' },
          { name: 'Fale Conosco', link: '/contact' }
        ]}
      >
        <S.Title>Fale Conosco</S.Title>

        <S.Description>contato@a2digital.com.br</S.Description>
        <S.Content>
          <S.MainLeft>
            <RenderConditional conditional={!state.success}>
              <InputField
                label="Nome"
                controlName="name"
                control={state.form.control}
                style={{ minWidth: '40%' }}
                message="Indique seu nome completo."
                onReset={() => state.form.resetField('name')}
              />

              <InputField
                label="E-mail"
                controlName="email"
                control={state.form.control}
                style={{ minWidth: '40%' }}
                onReset={() => state.form.resetField('email')}
                message="A resposta será enviada ao endereço informado."
              />

              <InputField
                label="Mensagem"
                controlName="message"
                control={state.form.control}
                style={{ minWidth: '40%' }}
                message="Indique como podemos apoiar."
                onReset={() => state.form.resetField('message')}
              />

              <Button
                loading={state.loading}
                style={{ width: '15rem' }}
                onClick={state.handleSubmit}
                disabled={!state.field.name || !state.field.email || !state.field.message}
              >
                Enviar
              </Button>
            </RenderConditional>

            <RenderConditional conditional={state.success}>
              <S.ContainerDescription>
                <S.Message>
                  A mensagem foi enviada ao atendimento comercial e será direcionada à área
                  competente. <br /> Logo enviaremos resposta para o seu e-mail.
                </S.Message>

                <S.Message>
                  Visite o site da{' '}
                  <a
                    style={{ color: 'var(--primary)' }}
                    href="https://a2solucoesinteligentes.com.br/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    A2 Soluções Inteligentes
                  </a>{' '}
                  para conhecer mais sobre nossos serviços.
                </S.Message>
              </S.ContainerDescription>

              <S.Button onClick={state.handleNewMessage}>Enviar nova mensagem</S.Button>
            </RenderConditional>
          </S.MainLeft>

          <S.MainRight>
            <S.ContactTitle>São Paulo</S.ContactTitle>
            <S.ContactDescription>+55 11 5464 6800</S.ContactDescription>
            <S.ContactDescription>Alameda Santos, 1293 – 4º Andar</S.ContactDescription>
            <S.ContactDescription>Cep: 01419-904 – São Paulo/SP, Brasil</S.ContactDescription>

            <S.ContactTitle style={{ margin: '5vh 0 0' }}>Barueri</S.ContactTitle>
            <S.ContactDescription>+55 11 5464 6800</S.ContactDescription>
            <S.ContactDescription>
              Alameda Rio Negro, 500, Conjunto 10 – Sala A
            </S.ContactDescription>
            <S.ContactDescription>Cep: 06454-000 – Barueri/SP, Brasil</S.ContactDescription>

            <S.ContactTitle style={{ margin: '5vh 0 0' }}>Rio da Janeiro</S.ContactTitle>
            <S.ContactDescription>+55 21 3514 5990</S.ContactDescription>
            <S.ContactDescription>
              Rua do Passeio, 38 – 2º andar – Salas 209 e 210
            </S.ContactDescription>
            <S.ContactDescription>Cep: 20.021-290 – Rio de Janeiro/RJ, Brasil</S.ContactDescription>
          </S.MainRight>
        </S.Content>
      </ContainerLayout>
    </S.Container>
  );
}
