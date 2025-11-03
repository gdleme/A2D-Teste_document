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

interface WelcomeProps {
  fullName: string;
  company: string;
  link: string;
}

export const Welcome = ({
  fullName = 'Vitória Agatha da Cunha',
  company,
  link = 'http://localhost:3000'
}: WelcomeProps) => {
  return (
    <Html>
      <Head />
      <Preview>A2Digital - Boas Vindas</Preview>
      <Tailwind>
        <Body className="bg-white my-auto mx-auto font-sans">
          <Container
            className="max-w-[600px] mx-auto p-4 border border-solid border-[#eaeaea] rounded my-[40px]"
            style={{ color: '#666666' }}
          >
            <Img
              src="https://a2digital.blob.core.windows.net/public/banner_boasvindas.png"
              alt="banner_boasvindas"
              className="w-[600px] h-auto"
              width="600"
              height="260"
            />
            <Text className="text-[16px] font-normal mt-4" style={{ color: '#666666' }}>
              Saudações, {fullName}!
            </Text>

            {company && (
              <Text className="text-[16px] leading-[24px] mt-4" style={{ color: '#666666' }}>
                Você foi cadastrado na plataforma A2 Digital como colaborador da organização{' '}
                {company} para acompanhamento de pedidos na A2 Soluções Inteligentes.
              </Text>
            )}

            <Text className="text-[16px] leading-[24px] mt-4" style={{ color: '#666666' }}>
              Para acessar a plataforma, entre no endereço da plataforma{' '}
              <Link
                href={link}
                className="text-blue-600 underline"
                style={{ textDecoration: 'underline' }}
              >
                A2 Digital
              </Link>
              , e informe seu email de cadastro. O link de acesso será enviado e tem validade de
              90min.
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

export default Welcome;
