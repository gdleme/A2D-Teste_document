import {
  Body,
  Container,
  Head,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Tailwind,
  Text
} from '@react-email/components';
import React from 'react';

export interface Props {
  name: string;
  link: string;
  message: string;
  companyNames: string[];
}

export function ShareCompaniesProjectsToUser(props: Props) {
  const { companyNames = ['a', 'b', 'c'], link, message, name } = props;
  return (
    <Html>
      <Head />
      <Preview>A2Digital - Projeto compartilhado com você</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container
            className="max-w-[600px] mx-auto p-4 border border-solid border-[#eaeaea] rounded my-[40px]"
            style={{ color: '#666666' }}
          >
            <Img
              src="https://a2digital.blob.core.windows.net/public/banner_boasvindas.png"
              alt="banner_projeto"
              className="w-[600px] h-auto"
              width="600"
              height="260"
            />

            <Text className="text-[16px] font-normal mt-4" style={{ color: '#666666' }}>
              Olá, {name}!
            </Text>

            <Text className="text-[16px] leading-[24px] mt-4" style={{ color: '#666666' }}>
              {message}
            </Text>

            <Text
              className="text-[16px] leading-[24px] mt-4 font-semibold"
              style={{ color: '#666666' }}
            >
              {companyNames.map((item) => (
                <React.Fragment key={item}>
                  Fonte Pagadora: <span className="font-normal">{item}</span>
                  <br />
                </React.Fragment>
              ))}
            </Text>

            <Text className="text-[16px] leading-[24px] mt-4" style={{ color: '#666666' }}>
              Você pode acessar clicando no link abaixo:
            </Text>

            <Section className="mt-4 text-center">
              <Link
                href={link}
                className="inline-block px-6 py-2 bg-blue-600 text-white rounded text-[16px] font-semibold"
                style={{
                  backgroundColor: '#2563eb',
                  padding: '10px 20px',
                  borderRadius: '5px',
                  textDecoration: 'none'
                }}
              >
                Acessar Projeto
              </Link>
            </Section>

            <Text className="text-[16px] leading-[1.5] mt-6" style={{ color: '#666666' }}>
              Caso tenha dúvidas, entre em contato com a nossa equipe pelo e-mail{' '}
              <Link
                href="mailto:a2digital@a2solucoesinteligentes.com.br"
                className="text-blue-600"
                style={{ textDecoration: 'underline' }}
              >
                a2digital@a2solucoesinteligentes.com.br
              </Link>
              .
            </Text>

            <Text className="text-[16px] leading-[24px] mt-4" style={{ color: '#666666' }}>
              Atenciosamente,
            </Text>

            <Text className="text-[16px] leading-[24px] mt-2" style={{ color: '#666666' }}>
              Equipe A2 Digital
            </Text>

            <Section className="mt-6" style={{ textAlign: 'center' }}>
              <Img
                src="https://a2digital.blob.core.windows.net/public/logo_grupo_a2.png"
                alt="logo"
                className="w-[180px] h-[50px]"
                width="180"
                height="50"
                style={{ display: 'block', margin: '0 auto' }}
              />
            </Section>

            <Section className="mt-6 text-center text-[10px] text-gray-600">
              <Text className="text-center text-[10px] text-gray-600 leading-[18px]">
                Enviado por <span className="font-bold">http://a2solucoesinteligentes.com.br</span>
                <br />
                São Paulo - Avenida Paulista, 1912 - 08º andar - SP - CEP:01310-200 ||
                <br />
                Rio de Janeiro - Av. Almirante Barroso, 81 sala 32A103 - RJ - CEP:20031-004
              </Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
}

export default ShareCompaniesProjectsToUser;
