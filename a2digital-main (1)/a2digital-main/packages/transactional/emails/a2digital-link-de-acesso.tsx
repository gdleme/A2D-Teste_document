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

interface AccessLinkProps {
  fullName: string;
  link: string;
  expiration: string;
}

export const AccessLink = ({
  fullName = 'Luciana Farias',
  expiration = '1000',
  link = 'http://localhost:3000/auth/authenticate?token=123'
}: AccessLinkProps) => {
  return (
    <Html>
      <Head />
      <Preview>A2Digital - Link de Acesso</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container
            className="max-w-[600px] mx-auto p-4 border border-solid border-[#eaeaea] rounded my-[40px]"
            style={{ color: '#666666' }}
          >
            <Img
              src="https://a2digital.blob.core.windows.net/assets/banner_acesso.png"
              alt="banner_boasvindas"
              className="w-full h-auto"
              width="600"
              height="260"
            />
            <Text className="text-[16px] font-normal mt-4" style={{ color: '#666666' }}>
              Olá, {fullName}!
            </Text>

            <Text className="text-[16px] leading-[24px] mt-4" style={{ color: '#666666' }}>
              Para acessar a A2 Digital clique no link de acesso abaixo:
            </Text>

            <Link
              href={link}
              className="text-blue-600 underline"
              style={{ textDecoration: 'underline' }}
            >
              Login A2 digital
            </Link>

            <Text className="text-[16px] leading-[1.5] mt-4" style={{ color: '#666666' }}>
              Esse link de acesso tem expiração de {expiration}.
            </Text>

            <Text className="text-[16px] leading-[1.5] mt-4" style={{ color: '#666666' }}>
              Ao necessitar de qualquer suporte, entre em contato conosco pelo e-mail{' '}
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
              Cordialmente,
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
};

export default AccessLink;
